import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ParticleSystem } from './particleSystem.js';
import { VisionController } from './visionController.js';
import { STATE } from './state.js';

/**
 * Main application class
 */
export class App {
    constructor() {
        this.initThree();
        this.initUI();
        
        // Async Load Process
        (async () => {
            const vision = new VisionController();
            
            // Parallel load vision and texture assets if needed, simplified here
            await vision.init();
            
            // Hide Loader
            document.getElementById('loader').style.opacity = 0;
            setTimeout(() => document.getElementById('loader').style.display = 'none', 1000);
            
            this.animate();
        })();
    }

    initThree() {
        const container = document.getElementById('canvas-container');

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.toneMapping = THREE.ReinhardToneMapping;
        this.renderer.toneMappingExposure = 2.2;
        container.appendChild(this.renderer.domElement);

        // Scene
        this.scene = new THREE.Scene();
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 2, 50);

        // Environment
        const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
        this.scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;

        // Lighting
        const ambient = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambient);

        const pointLight = new THREE.PointLight(0xffaa00, 2, 50);
        this.scene.add(pointLight);

        const spotGold = new THREE.SpotLight(0xd4af37, 1200);
        spotGold.position.set(30, 40, 40);
        spotGold.angle = 0.5;
        spotGold.penumbra = 0.5;
        this.scene.add(spotGold);

        const spotBlue = new THREE.SpotLight(0x0044ff, 600);
        spotBlue.position.set(-30, 20, -30);
        spotBlue.angle = 0.5;
        this.scene.add(spotBlue);

        // Particles
        this.particleSys = new ParticleSystem(this.scene);

        // Post Processing
        this.composer = new EffectComposer(this.renderer);
        const renderPass = new RenderPass(this.scene, this.camera);
        this.composer.addPass(renderPass);

        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            0.45, // strength
            0.4,  // radius
            0.7   // threshold
        );
        this.composer.addPass(bloomPass);

        // Events
        window.addEventListener('resize', this.onResize.bind(this));
    }

    initUI() {
        // Upload logic
        const input = document.getElementById('photo-upload');
        input.addEventListener('change', (ev) => {
            const f = ev.target.files[0];
            if (!f) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                new THREE.TextureLoader().load(e.target.result, (t) => {
                    t.colorSpace = THREE.SRGBColorSpace;
                    this.particleSys.addPhotoToScene(t);
                    // Switch to tree mode to see it inserted
                    STATE.mode = 'TREE'; 
                });
            };
            reader.readAsDataURL(f);
        });

        // H Key
        window.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 'h') {
                document.getElementById('ui-container').classList.toggle('ui-hidden');
            }
        });
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.composer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));
        
        STATE.time += 0.01;

        this.particleSys.update();
        this.composer.render();
    }
}

// Start the application
new App();

