varying float vZ;
varying float vGlow;

float map(float value, float oldMin, float oldMax, float newMin, float newMax) {
    return newMin + (newMax - newMin) * (value - oldMin) / (oldMax - oldMin);
}

void main()
{
    float alpha = clamp(map(vZ / 2., -1. / 2., 30. / 2., 0.02, 0.15), 0.0, 0.3);
    alpha += vGlow * 0.12;

    vec3 color = mix(vec3(0.6), vec3(0.78, 0.84, 0.95), clamp(vGlow * 0.7, 0.0, 1.0));

    float d = length(gl_PointCoord - 0.5) * 2.0;
    float sprite = pow(max(1.0 - d, 0.0), 1.8);

    gl_FragColor = vec4(color, alpha * sprite);
}
