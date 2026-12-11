import * as THREE from 'three';
import fragment from './fragment.glsl?raw';
import vertex from './vertex.glsl?raw';

type ParticleMaterial = THREE.ShaderMaterial & {
	uniforms: { time: THREE.IUniform<number> };
};

export class Scene {
	private el: HTMLElement;
	private time = 0;
	private camera: THREE.PerspectiveCamera;
	private scene: THREE.Scene;
	private renderer: THREE.WebGLRenderer;
	private particles: THREE.Points<THREE.PlaneGeometry, ParticleMaterial>;

	constructor(options: { el: HTMLElement }) {
		this.el = options.el;

		this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 1, 2000);
		this.camera.position.z = 350;
		this.camera.position.y = 200;
		this.camera.lookAt(new THREE.Vector3(0, 0, 0));

		this.scene = new THREE.Scene();

		this.renderer = new THREE.WebGLRenderer({ alpha: true });
		this.renderer.setPixelRatio(window.devicePixelRatio);
		this.renderer.setSize(window.innerWidth, window.innerHeight);
		this.el.appendChild(this.renderer.domElement);

		this.particles = this.createParticles();
		this.scene.add(this.particles);

		window.addEventListener('resize', this.resize);
		this.resize();
		this.render();
	}

	private createParticles(): THREE.Points<THREE.PlaneGeometry, ParticleMaterial> {
		const plane = new THREE.PlaneGeometry(800, 250, 250, 125);

		const textureLoader = new THREE.TextureLoader();
		textureLoader.crossOrigin = '';

		const material = new THREE.ShaderMaterial({
			uniforms: {
				time: { value: 1.0 },
				particleTexture: {
					value: textureLoader.load(
						'https://s3-us-west-2.amazonaws.com/s.cdpn.io/1081752/spark1.png'
					)
				},
				resolution: { value: new THREE.Vector2() }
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

	private resize = (): void => {
		const w = window.innerWidth;
		const h = window.innerHeight;
		this.renderer.setSize(w, h);
		this.camera.aspect = w / h;
		this.camera.updateProjectionMatrix();
	};

	private render = (): void => {
		requestAnimationFrame(this.render);
		this.time += 0.01;
		this.particles.material.uniforms.time.value = this.time;
		this.renderer.render(this.scene, this.camera);
	};
}
