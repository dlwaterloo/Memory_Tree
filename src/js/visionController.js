import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { STATE } from './state.js';

/**
 * Handles computer vision and gesture recognition using MediaPipe
 */
export class VisionController {
    constructor() {
        this.video = document.getElementById('webcam-video');
        this.lastVideoTime = -1;
        this.results = undefined;
        this.running = false;
    }

    async init() {
        const vision = await FilesetResolver.forVisionTasks(
            "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
        );
        
        this.handLandmarker = await HandLandmarker.createFromOptions(vision, {
            baseOptions: {
                modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                delegate: "GPU"
            },
            runningMode: "VIDEO",
            numHands: 1
        });

        // Start Webcam
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            this.video.srcObject = stream;
            await new Promise(r => this.video.onloadeddata = r);
            this.running = true;
            this.loop();
        }
    }

    loop() {
        if(this.running) {
            let startTimeMs = performance.now();
            if (this.video.currentTime !== this.lastVideoTime) {
                this.lastVideoTime = this.video.currentTime;
                this.results = this.handLandmarker.detectForVideo(this.video, startTimeMs);
                this.processGestures();
            }
            requestAnimationFrame(() => this.loop());
        }
    }

    processGestures() {
        if (!this.results || !this.results.landmarks || this.results.landmarks.length === 0) {
            // Reset rotation if no hand
            STATE.handRotation = { x: 0, y: 0 };
            return;
        }

        const lm = this.results.landmarks[0]; // First hand

        // 1. Map Position to Rotation
        // Hand Center (9 is middle finger mcp) approx center of palm
        const centerX = lm[9].x; // 0-1
        const centerY = lm[9].y; // 0-1
        // Map 0-1 to -1 to 1 range
        STATE.handRotation.x = (centerX - 0.5) * 2; 
        STATE.handRotation.y = (centerY - 0.5) * 2; 

        // 2. Gesture Recognition
        const wrist = lm[0];
        const thumbTip = lm[4];
        const indexTip = lm[8];
        const tips = [lm[8], lm[12], lm[16], lm[20]];

        // Distance thumb to index (Pinch)
        const pinchDist = Math.hypot(thumbTip.x - indexTip.x, thumbTip.y - indexTip.y);

        // Average distance from tips to wrist
        let totalDist = 0;
        tips.forEach(t => {
            totalDist += Math.hypot(t.x - wrist.x, t.y - wrist.y);
        });
        const avgDist = totalDist / 4;

        // Logic thresholds
        if (pinchDist < 0.05) {
            if (STATE.mode !== 'FOCUS') console.log("Gesture: PINCH -> FOCUS");
            STATE.mode = 'FOCUS';
        } else if (avgDist < 0.25) {
            if (STATE.mode !== 'TREE') console.log("Gesture: FIST -> TREE");
            STATE.mode = 'TREE';
        } else if (avgDist > 0.4) {
            if (STATE.mode !== 'SCATTER') console.log("Gesture: OPEN -> SCATTER");
            STATE.mode = 'SCATTER';
        }
    }
}

