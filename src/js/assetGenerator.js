import * as THREE from 'three';

/**
 * Utility class for generating textures and assets
 */
export class AssetGenerator {
    /**
     * Creates a candy cane stripe texture
     * @returns {THREE.CanvasTexture}
     */
    static createCandyCaneTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        
        // White bg
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 128, 128);
        
        // Red stripes
        ctx.fillStyle = '#ff0000';
        ctx.translate(64, 64);
        ctx.rotate(Math.PI / 4);
        for(let i = -100; i < 200; i+= 30) {
            ctx.fillRect(i - 64, -100, 10, 300);
        }
        
        return new THREE.CanvasTexture(canvas);
    }

    /**
     * Creates a default placeholder photo texture
     * @returns {THREE.CanvasTexture}
     */
    static createDefaultPhotoTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(0, 0, 512, 512);
        
        // Border
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 20;
        ctx.strokeRect(10, 10, 492, 492);

        // Text
        ctx.font = 'bold 60px Cinzel';
        ctx.fillStyle = '#fceea7';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JOYEUX', 256, 220);
        ctx.fillText('NOEL', 256, 292);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
    }
}

