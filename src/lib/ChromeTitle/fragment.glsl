// Simplex 2D noise, Ian McEwan / Ashima Arts, MIT license
// https://github.com/ashima/webgl-noise
vec3 permute3(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute3(permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
}

uniform sampler2D mask;
uniform vec2 texel;
uniform vec2 aspect;
uniform float time;
uniform vec2 mouse;
uniform float hover;
uniform float energy;
uniform float bevel;

varying vec2 vUv;

vec2 flow(vec2 p, float t) {
    return vec2(
        snoise(p + vec2(t * 0.05, -t * 0.03)),
        snoise(p + vec2(-t * 0.04, t * 0.05) + 17.3)
    );
}

vec3 environment(vec3 r, vec2 screen) {
    float y = r.y * 0.6 + (screen.y - 0.5) * 1.4;
    float x = r.x * 0.6 + screen.x;

    vec3 top = vec3(0.96, 0.96, 0.97);
    vec3 upper = vec3(0.80, 0.80, 0.82);
    vec3 middle = vec3(0.56, 0.56, 0.58);
    vec3 lower = vec3(0.86, 0.86, 0.87);

    vec3 col = mix(middle, upper, smoothstep(-0.05, 0.25, y));
    col = mix(col, top, smoothstep(0.2, 0.55, y));
    col = mix(col, lower, smoothstep(-0.05, -0.45, y));

    float sweep = fract(time * 0.045) * 3.2 - 1.1;
    float sheen = exp(-pow((x - y * 0.35 - sweep) * 7.0, 2.0));
    col += sheen * 0.22;

    return col;
}

void main() {
    vec2 p = vUv * aspect;
    vec2 m = mouse * aspect;
    vec2 toMouse = p - m;
    float dist = length(toMouse);
    vec2 dir = dist > 1e-4 ? toMouse / dist : vec2(0.0);

    float wave = dist * 22.0 - time * 4.0;
    float rippleFalloff = exp(-dist * 6.0) * energy;

    vec2 offset = dir * sin(wave) * rippleFalloff * 0.0025;
    vec2 uv = vUv + offset / aspect;

    vec4 base = texture2D(mask, uv);
    float alpha = base.r;
    float height = base.g;

    vec2 dx = vec2(texel.x * 1.5, 0.0);
    vec2 dy = vec2(0.0, texel.y * 1.5);
    float hx = texture2D(mask, uv + dx).g - texture2D(mask, uv - dx).g;
    float hy = texture2D(mask, uv + dy).g - texture2D(mask, uv - dy).g;

    vec3 n = normalize(vec3(-hx * bevel, -hy * bevel, 1.0));
    n.xy += flow(p * 3.0, time) * 0.025;
    n.xy += dir * cos(wave) * rippleFalloff * 0.12;
    n = normalize(n);

    vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
    vec3 col = environment(r, vUv);

    vec3 light = normalize(vec3((m - p) * 1.2, 0.8));
    float facing = max(dot(r, light), 0.0);
    float spec = pow(facing, 40.0) * 0.45 + pow(facing, 6.0) * 0.06;
    col += spec * hover;

    col *= mix(0.9, 1.0, smoothstep(0.05, 0.5, height));

    float glow = texture2D(mask, vUv).b * 0.1;
    float outAlpha = alpha + (1.0 - alpha) * glow;
    vec3 outColor = (col * alpha + vec3(0.8) * glow * (1.0 - alpha)) / max(outAlpha, 1e-4);

    gl_FragColor = vec4(outColor, outAlpha);
}
