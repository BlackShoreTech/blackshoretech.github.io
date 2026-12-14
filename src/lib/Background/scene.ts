import * as THREE from 'three';
import fragment from './fragment.glsl?raw';
import vertex from './vertex.glsl?raw';

type ParticleUniforms = {
	time: THREE.IUniform<number>;
	clock: THREE.IUniform<number>;
	amplitude: THREE.IUniform<number>;
	mouse: THREE.IUniform<THREE.Vector3>;
	mouseStrength: THREE.IUniform<number>;
	energy: THREE.IUniform<number>;
	pointSize: THREE.IUniform<number>;
};

type ParticleMaterial = THREE.ShaderMaterial & { uniforms: ParticleUniforms };

const BASE_CAMERA = new THREE.Vector3(0, 200, 350);

export class Scene {
	private el: HTMLElement;
	private camera: THREE.PerspectiveCamera;
	private scene: THREE.Scene;
	private renderer: THREE.WebGLRenderer;
	private particles: THREE.Points<THREE.PlaneGeometry, ParticleMaterial>;
	private raycaster = new THREE.Raycaster();
	private floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
	private timer = new THREE.Timer();
	private reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	private pointer = new THREE.Vector2(0, 0);
	private pointerTarget = new THREE.Vector2(0, 0);
	private pointerActive = false;
	private pointerSpeed = 0;
	private mouseWorld = new THREE.Vector3(0, 0, 1000);
	private mouseHit = false;

	private scroll = 0;
	private scrollTarget = 0;
	private scrollVelocity = 0;
	private lastScrollY = window.scrollY;

	private time = 0;
	private clock = 0;
	private frame = 0;

	constructor(options: { el: HTMLElement }) {
		this.el = options.el;

		this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1, 2000);
		this.camera.position.copy(BASE_CAMERA);
		this.camera.lookAt(0, 0, 0);

		this.scene = new THREE.Scene();

		this.renderer = new THREE.WebGLRenderer({ alpha: true });
		this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		this.renderer.setSize(window.innerWidth, window.innerHeight);
		this.el.appendChild(this.renderer.domElement);

		this.particles = this.createParticles();
		this.scene.add(this.particles);

		this.timer.connect(document);
		window.addEventListener('resize', this.resize);
		window.addEventListener('pointermove', this.pointerMove, { passive: true });
		document.documentElement.addEventListener('pointerleave', this.pointerLeave);
		window.addEventListener('scroll', this.onScroll, { passive: true });

		this.onScroll();
		this.scroll = this.scrollTarget;
		this.resize();
		this.frame = requestAnimationFrame(this.render);
	}

	destroy(): void {
		cancelAnimationFrame(this.frame);
		window.removeEventListener('resize', this.resize);
		window.removeEventListener('pointermove', this.pointerMove);
		document.documentElement.removeEventListener('pointerleave', this.pointerLeave);
		window.removeEventListener('scroll', this.onScroll);
		this.timer.dispose();
		this.particles.geometry.dispose();
		this.particles.material.dispose();
		this.renderer.dispose();
		this.renderer.domElement.remove();
	}

	private createParticles(): THREE.Points<THREE.PlaneGeometry, ParticleMaterial> {
		const plane = new THREE.PlaneGeometry(800, 250, 250, 125);

		const material = new THREE.ShaderMaterial({
			uniforms: {
				time: { value: 1.0 },
				clock: { value: 0 },
				amplitude: { value: 1 },
				mouse: { value: this.mouseWorld },
				mouseStrength: { value: 0 },
				energy: { value: 0 },
				pointSize: { value: 5 }
			},
			vertexShader: vertex,
			fragmentShader: fragment,
			blending: THREE.AdditiveBlending,
			depthTest: false,
			transparent: true
		}) as ParticleMaterial;

		const particles = new THREE.Points(plane, material);
		particles.rotation.x = THREE.MathUtils.degToRad(-90);
		return particles;
	}

	private pointerMove = (event: PointerEvent): void => {
		const x = (event.clientX / window.innerWidth) * 2 - 1;
		const y = -(event.clientY / window.innerHeight) * 2 + 1;
		this.pointerSpeed += Math.hypot(x - this.pointerTarget.x, y - this.pointerTarget.y);
		this.pointerTarget.set(x, y);
		this.pointerActive = true;
	};

	private pointerLeave = (): void => {
		this.pointerActive = false;
	};

	private onScroll = (): void => {
		const y = window.scrollY;
		this.scrollVelocity += Math.abs(y - this.lastScrollY) / window.innerHeight;
		this.lastScrollY = y;
		this.scrollTarget = Math.min(y / window.innerHeight, 3);
	};

	private resize = (): void => {
		const w = window.innerWidth;
		const h = window.innerHeight;
		this.renderer.setSize(w, h);
		this.camera.aspect = w / h;
		this.camera.updateProjectionMatrix();
		this.particles.material.uniforms.pointSize.value = Math.max(3, Math.min(5, w / 300));
	};

	private updatePointer(ease: number): void {
		this.pointer.lerp(this.pointerTarget, ease);
		this.raycaster.setFromCamera(this.pointer, this.camera);
		this.mouseHit =
			this.pointerActive && this.raycaster.ray.intersectPlane(this.floor, this.mouseWorld) !== null;
	}

	private updateCamera(ease: number): void {
		const s = this.scroll;
		const target = new THREE.Vector3(
			BASE_CAMERA.x + this.pointer.x * 30,
			BASE_CAMERA.y - Math.min(s, 1.5) * 70 + this.pointer.y * 15,
			BASE_CAMERA.z - Math.min(s, 1.5) * 50
		);
		this.camera.position.lerp(target, ease);
		this.camera.lookAt(this.pointer.x * 20, 0, -Math.min(s, 1.5) * 60);
	}

	private render = (): void => {
		this.frame = requestAnimationFrame(this.render);
		this.timer.update();
		const dt = Math.min(this.timer.getDelta(), 0.05);
		const ease = 1 - Math.exp(-dt * 4);
		const uniforms = this.particles.material.uniforms;

		this.scroll += (this.scrollTarget - this.scroll) * ease;
		this.scrollVelocity *= Math.exp(-dt * 3);
		this.pointerSpeed *= Math.exp(-dt * 2.5);

		const surge = Math.min(this.scrollVelocity * 6, 2.5);
		const motion = this.reducedMotion ? 0.25 : 1;

		this.time += dt * 0.6 * motion * (1 + surge * 1.5);
		this.clock += dt * motion;

		this.updatePointer(ease);
		this.updateCamera(ease);
		this.particles.rotation.z = this.scroll * 0.12;

		const strengthTarget = this.mouseHit && !this.reducedMotion ? 1 : 0;
		uniforms.mouseStrength.value += (strengthTarget - uniforms.mouseStrength.value) * ease;
		uniforms.energy.value = Math.min(this.pointerSpeed * 2, 1.5);
		uniforms.amplitude.value += (1 + surge * 0.35 - uniforms.amplitude.value) * ease;
		uniforms.time.value = this.time;
		uniforms.clock.value = this.clock;

		this.renderer.render(this.scene, this.camera);
	};
}
