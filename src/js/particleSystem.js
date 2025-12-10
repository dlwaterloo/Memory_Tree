import * as THREE from 'three';
import { STATE } from './state.js';
import { AssetGenerator } from './assetGenerator.js';

/**
 * Manages the particle system for decorations and photos
 */
export class ParticleSystem {
    constructor(scene) {
        this.scene = scene;
        this.particles = [];
        this.mainGroup = new THREE.Group();
        this.scene.add(this.mainGroup);

        this.geometries = {
            box: new THREE.BoxGeometry(0.8, 0.8, 0.8),
            sphere: new THREE.SphereGeometry(0.5, 16, 16),
            frame: new THREE.BoxGeometry(4, 5, 0.2) // For photos
        };

        // Candy Cane Geometry
        const path = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, -1, 0),
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(0.5, 1.5, 0),
        ]);
        this.geometries.cane = new THREE.TubeGeometry(path, 20, 0.15, 8, false);

        this.materials = {
            goldStd: new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 }),
            greenStd: new THREE.MeshStandardMaterial({ color: 0x0f3b1e, roughness: 0.6, metalness: 0.2 }),
            goldPhys: new THREE.MeshPhysicalMaterial({ color: 0xd4af37, metalness: 1, roughness: 0.2, clearcoat: 1 }),
            redPhys: new THREE.MeshPhysicalMaterial({ color: 0xaa0000, metalness: 0.1, roughness: 0.2, clearcoat: 1.0 }),
            cane: new THREE.MeshStandardMaterial({ map: AssetGenerator.createCandyCaneTexture(), roughness: 0.4 }),
            photoFrame: new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.2, metalness: 0.9 })
        };

        this.initParticles();
    }

    initParticles() {
        // 1. Main Particles (1500)
        for (let i = 0; i < 1500; i++) {
            const type = Math.random();
            let mesh;

            if (type < 0.4) {
                mesh = new THREE.Mesh(this.geometries.box, Math.random() > 0.5 ? this.materials.goldStd : this.materials.greenStd);
            } else if (type < 0.8) {
                mesh = new THREE.Mesh(this.geometries.sphere, Math.random() > 0.5 ? this.materials.goldPhys : this.materials.redPhys);
            } else {
                mesh = new THREE.Mesh(this.geometries.cane, this.materials.cane);
            }

            this.addParticle(mesh, 'DECO');
        }

        // 2. Dust/Glow Particles (2500) - Simple tiny boxes for performance
        const dustGeo = new THREE.BoxGeometry(0.1, 0.1, 0.1);
        const dustMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        for (let i = 0; i < 2500; i++) {
            const mesh = new THREE.Mesh(dustGeo, dustMat);
            this.addParticle(mesh, 'DUST');
        }

        // 3. Initial Photo
        const defaultPhoto = AssetGenerator.createDefaultPhotoTexture();
        this.addPhotoToScene(defaultPhoto);
    }

    addParticle(mesh, type) {
        // Initialize physics/state data
        mesh.userData = {
            type: type,
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 0.2,
                (Math.random() - 0.5) * 0.2,
                (Math.random() - 0.5) * 0.2
            ),
            rotationSpeed: new THREE.Vector3(
                Math.random() * 0.05,
                Math.random() * 0.05,
                Math.random() * 0.05
            ),
            treePos: this.calculateTreePos(this.particles.length, type),
            scatterPos: this.calculateScatterPos(),
            currentPos: new THREE.Vector3(),
            isPhoto: type === 'PHOTO'
        };

        // Set initial random position for entrance effect
        mesh.position.copy(mesh.userData.scatterPos);
        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        
        this.mainGroup.add(mesh);
        this.particles.push(mesh);
    }

    calculateTreePos(index, type) {
        if (type === 'DUST') {
            // Wider, floaty aura
            const t = Math.random();
            const angle = t * 100;
            const h = (Math.random() - 0.5) * 60;
            const r = 25 * (1 - (h + 30) / 60) + Math.random() * 5;
            return new THREE.Vector3(
                Math.cos(angle) * r,
                h,
                Math.sin(angle) * r
            );
        }

        // Spiral Cone Formula
        // Height from -25 to 25
        const t = index / 1500; // rough normalized index
        const height = 25 - (t * 50); 
        const normalizedHeight = (height + 25) / 50; // 1 at top, 0 at bottom
        const maxRadius = 18;
        const radius = maxRadius * (1 - normalizedHeight) + 1; // Cone shape
        const angle = normalizedHeight * 25 * Math.PI; // Spiral tightens

        return new THREE.Vector3(
            Math.cos(angle) * radius,
            height,
            Math.sin(angle) * radius
        );
    }

    calculateScatterPos() {
        // Sphere distribution radius 8-20
        const r = 8 + Math.random() * 12;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        
        return new THREE.Vector3(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
        );
    }

    addPhotoToScene(texture) {
        // Create Frame
        const frameMesh = new THREE.Mesh(this.geometries.frame, this.materials.photoFrame);
        
        // Create Photo Plane
        const planeGeo = new THREE.PlaneGeometry(3.5, 3.5);
        const planeMat = new THREE.MeshBasicMaterial({ map: texture });
        const photoPlane = new THREE.Mesh(planeGeo, planeMat);
        photoPlane.position.z = 0.11;
        
        frameMesh.add(photoPlane);
        
        this.addParticle(frameMesh, 'PHOTO');
    }

    update() {
        const targetVec = new THREE.Vector3();

        // Pick a focus target if in FOCUS mode and none selected
        if (STATE.mode === 'FOCUS' && STATE.targetPhotoIndex === -1) {
            const photos = this.particles.map((p, i) => p.userData.type === 'PHOTO' ? i : -1).filter(i => i !== -1);
            if (photos.length > 0) {
                STATE.targetPhotoIndex = photos[Math.floor(Math.random() * photos.length)];
            }
        } else if (STATE.mode !== 'FOCUS') {
            STATE.targetPhotoIndex = -1;
        }

        this.particles.forEach((p, i) => {
            let target;

            // 1. Determine Target Position based on Mode
            if (STATE.mode === 'TREE') {
                target = p.userData.treePos;
                // Gentle rotation for decoration
                if(p.userData.type === 'DECO') {
                    p.rotation.y += 0.01;
                }
            } else if (STATE.mode === 'SCATTER') {
                target = p.userData.scatterPos;
                // Scatter Logic: Rotate based on velocity
                p.rotation.x += p.userData.rotationSpeed.x;
                p.rotation.y += p.userData.rotationSpeed.y;
            } else if (STATE.mode === 'FOCUS') {
                if (i === STATE.targetPhotoIndex) {
                    // Target Photo moves to camera front
                    target = new THREE.Vector3(0, 2, 35);
                    p.lookAt(0, 2, 50); // Look at camera
                    // Scale logic handled below
                } else {
                    // Background particles push back
                    target = p.userData.scatterPos.clone().multiplyScalar(1.5);
                }
            }

            // 2. LERP Position
            p.position.lerp(target, 0.05);

            // 3. Scale Handling (Focus Mode)
            let targetScale = 1;
            if (STATE.mode === 'FOCUS' && i === STATE.targetPhotoIndex) {
                targetScale = 4.5;
            } 
            p.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        });

        // Apply MediaPipe Hand Rotation to the whole group
        // Smooth interpolation for rotation
        this.mainGroup.rotation.y = THREE.MathUtils.lerp(this.mainGroup.rotation.y, STATE.handRotation.x * Math.PI, 0.1);
        this.mainGroup.rotation.x = THREE.MathUtils.lerp(this.mainGroup.rotation.x, STATE.handRotation.y * Math.PI, 0.1);
    }
}

