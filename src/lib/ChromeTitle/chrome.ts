import * as THREE from 'three';
import fragment from './fragment.glsl?raw';

const vertex = `
varying vec2 vUv;
void main() {
	vUv = uv;
	gl_Position = vec4(position, 1.0);
}
`;

type ChromeUniforms = {
	mask: THREE.IUniform<THREE.Texture | null>;
	texel: THREE.IUniform<THREE.Vector2>;
	aspect: THREE.IUniform<THREE.Vector2>;
	time: THREE.IUniform<number>;
	mouse: THREE.IUniform<THREE.Vector2>;
	hover: THREE.IUniform<number>;
	energy: THREE.IUniform<number>;
	bevel: THREE.IUniform<number>;
};

export const BLEED_EM = 0.45;

export class ChromeText {
	private canvas: HTMLCanvasElement;
	private words: HTMLElement[];
	private renderer: THREE.WebGLRenderer;
	private scene = new THREE.Scene();
	private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	private material: THREE.ShaderMaterial & { uniforms: ChromeUniforms };
	private mesh: THREE.Mesh;
	private maskCanvas = document.createElement('canvas');
	private texture: THREE.CanvasTexture;
	private timer = new THREE.Timer();
	private resizeObserver: ResizeObserver;
	private intersectionObserver: IntersectionObserver;
	private reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	private mouseTarget = new THREE.Vector2(0.25, 1.4);
	private hoverTarget = 0;
	private energy = 0;
	private time = 0;
	private visible = true;
	private frame = 0;

	constructor(canvas: HTMLCanvasElement, words: HTMLElement[]) {
		this.canvas = canvas;
		this.words = words;

		this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
		this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		this.renderer.setClearColor(0x000000, 0);

		this.texture = new THREE.CanvasTexture(this.maskCanvas);
		this.texture.minFilter = THREE.LinearFilter;
		this.texture.magFilter = THREE.LinearFilter;
		this.texture.generateMipmaps = false;

		this.material = new THREE.ShaderMaterial({
			uniforms: {
				mask: { value: this.texture },
				texel: { value: new THREE.Vector2(1, 1) },
				aspect: { value: new THREE.Vector2(1, 1) },
				time: { value: 0 },
				mouse: { value: this.mouseTarget.clone() },
				hover: { value: 0 },
				energy: { value: 0 },
				bevel: { value: 4 }
			},
			vertexShader: vertex,
			fragmentShader: fragment,
			transparent: true,
			depthTest: false
		}) as THREE.ShaderMaterial & { uniforms: ChromeUniforms };

		this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
		this.scene.add(this.mesh);

		this.timer.connect(document);
		this.resizeObserver = new ResizeObserver(() => this.layout());
		this.resizeObserver.observe(canvas);
		this.intersectionObserver = new IntersectionObserver(([entry]) => {
			this.visible = entry.isIntersecting;
		});
		this.intersectionObserver.observe(canvas);
		window.addEventListener('pointermove', this.pointerMove, { passive: true });

		this.layout();
		this.frame = requestAnimationFrame(this.render);
	}

	destroy(): void {
		cancelAnimationFrame(this.frame);
		this.resizeObserver.disconnect();
		this.intersectionObserver.disconnect();
		window.removeEventListener('pointermove', this.pointerMove);
		this.timer.dispose();
		this.texture.dispose();
		this.material.dispose();
		this.mesh.geometry.dispose();
		this.renderer.dispose();
	}

	layout(): void {
		const rect = this.canvas.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;

		const ratio = this.renderer.getPixelRatio();
		this.renderer.setSize(rect.width, rect.height, false);
		const width = Math.round(rect.width * ratio);
		const height = Math.round(rect.height * ratio);

		this.drawMask(rect, width, height, ratio);

		const uniforms = this.material.uniforms;
		uniforms.texel.value.set(1 / width, 1 / height);
		uniforms.aspect.value.set(rect.width / rect.height, 1);
	}

	private drawMask(rect: DOMRect, width: number, height: number, ratio: number): void {
		const style = getComputedStyle(this.words[0]);
		const fontSize = parseFloat(style.fontSize);
		const letterSpacing = parseFloat(style.letterSpacing) || 0;
		const font = `${style.fontStyle} ${style.fontWeight} ${fontSize * ratio}px ${style.fontFamily}`;

		this.maskCanvas.width = width;
		this.maskCanvas.height = height;
		const ctx = this.maskCanvas.getContext('2d');
		if (!ctx) return;

		ctx.fillStyle = '#000';
		ctx.fillRect(0, 0, width, height);
		ctx.globalCompositeOperation = 'lighter';
		ctx.font = font;
		ctx.textBaseline = 'alphabetic';
		if ('letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing * ratio}px`;

		const offset = width + 1000;
		const passes = [
			{ color: 'rgb(255,0,0)', blur: 0 },
			{ color: 'rgb(0,255,0)', blur: fontSize * 0.03 * ratio },
			{ color: 'rgb(0,0,255)', blur: fontSize * 0.25 * ratio }
		];

		for (const pass of passes) {
			ctx.shadowColor = pass.color;
			ctx.shadowBlur = pass.blur;
			ctx.shadowOffsetX = pass.blur ? offset : 0;
			ctx.fillStyle = pass.blur ? '#000' : pass.color;

			for (const word of this.words) {
				const box = word.getBoundingClientRect();
				const metrics = ctx.measureText(word.textContent ?? '');
				const x = (box.left - rect.left) * ratio;
				const y = (box.top - rect.top) * ratio + metrics.fontBoundingBoxAscent;
				ctx.fillText(word.textContent ?? '', pass.blur ? x - offset : x, y);
			}
		}

		this.material.uniforms.bevel.value = fontSize * 0.03 * ratio * 0.5;
		this.texture.needsUpdate = true;
	}

	private pointerMove = (event: PointerEvent): void => {
		const rect = this.canvas.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width;
		const y = 1 - (event.clientY - rect.top) / rect.height;
		const dx = x - this.mouseTarget.x;
		const dy = (y - this.mouseTarget.y) / (rect.width / rect.height);
		const inside = x > -0.1 && x < 1.1 && y > -0.4 && y < 1.4;

		this.mouseTarget.set(x, y);
		this.hoverTarget = inside ? 1 : 0;
		if (inside) this.energy = Math.min(this.energy + Math.hypot(dx, dy) * 4, 0.6);
	};

	private render = (): void => {
		this.frame = requestAnimationFrame(this.render);
		this.timer.update();
		if (!this.visible) return;

		const dt = Math.min(this.timer.getDelta(), 0.05);
		const ease = 1 - Math.exp(-dt * 6);
		const uniforms = this.material.uniforms;

		this.time += dt * (this.reducedMotion ? 0.2 : 1);
		this.energy *= Math.exp(-dt * 1.6);

		uniforms.time.value = this.time;
		uniforms.mouse.value.lerp(this.mouseTarget, ease);
		uniforms.hover.value += (this.hoverTarget - uniforms.hover.value) * ease;
		uniforms.energy.value = this.reducedMotion ? 0 : this.energy;

		this.renderer.render(this.scene, this.camera);
	};
}
