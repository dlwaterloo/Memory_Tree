# 🎄 Magical Christmas Tree

> An immersive 3D Christmas tree experience powered by Three.js and MediaPipe hand gesture recognition. Transform your memories into interactive decorations and control your tree with natural hand movements.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Three.js](https://img.shields.io/badge/Three.js-0.160.0-black)](https://threejs.org/)
[![MediaPipe](https://img.shields.io/badge/MediaPipe-0.10.3-blue)](https://mediapipe.dev/)

## ✨ Features

### 🎨 Visual Experience
- **3D Interactive Tree**: Beautiful spiral-cone Christmas tree with 4000+ particles
- **Dynamic Decorations**: Gold and green ornaments, candy canes, and glowing dust particles
- **Post-Processing Effects**: Unreal bloom, realistic lighting, and smooth animations
- **Photo Integration**: Upload and display your photos as framed decorations on the tree

### 🤲 Gesture Controls
- **✋ Open Hand** → **SCATTER Mode**: Particles spread out in a sphere formation
- **✊ Fist** → **TREE Mode**: Particles form the classic Christmas tree shape
- **👌 Pinch** → **FOCUS Mode**: Zooms in on a randomly selected photo
- **Hand Movement**: Rotate the entire tree by moving your hand position

### 🎯 User Experience
- **Intuitive UI**: Glass-morphism design with elegant gold accents
- **Keyboard Shortcuts**: Press `H` to toggle UI visibility
- **Responsive Design**: Works on desktop and tablet devices
- **Performance Optimized**: Efficient particle system with instanced rendering

## 📋 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Usage Guide](#-usage-guide)
- [Architecture](#-architecture)
- [Technologies](#-technologies-used)
- [Browser Compatibility](#-browser-compatibility)
- [Troubleshooting](#-troubleshooting)
- [Development](#-development)
- [License](#-license)

## 📁 Project Structure

```
photo_tree/
├── src/
│   ├── index.html              # Main HTML entry point with import maps
│   ├── css/
│   │   └── styles.css          # Styles, CSS variables, and animations
│   └── js/
│       ├── app.js              # Main application orchestrator
│       ├── state.js            # Global application state management
│       ├── assetGenerator.js  # Texture and asset generation utilities
│       ├── particleSystem.js  # 3D particle system and tree formation logic
│       └── visionController.js # MediaPipe hand gesture recognition
├── package.json                # Project configuration and scripts
├── README.md                   # Project documentation
└── .gitignore                  # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

- **Modern Web Browser** with WebGL 2.0 support
- **Webcam** (optional but recommended for gesture control)
- **Node.js** v14+ (optional, for local development server)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd photo_tree
   ```

2. **Install dependencies** (optional - only needed for local server)
   ```bash
   npm install
   ```

### Running the Application

#### Option 1: Using npm (Recommended)
```bash
npm start
# or for development
npm run dev
```
Then navigate to `http://localhost:8080` in your browser.

#### Option 2: Using Python
```bash
cd src
python -m http.server 8080
```

#### Option 3: Using VS Code Live Server
1. Install the "Live Server" extension
2. Right-click on `src/index.html`
3. Select "Open with Live Server"

#### Option 4: Using any static file server
Any HTTP server that serves static files will work. Just ensure you're serving from the `src/` directory.

> ⚠️ **Important**: The application **must** be served over HTTP/HTTPS (not `file://`) due to browser security restrictions for:
> - Webcam access (MediaStream API)
> - ES6 module imports
> - CORS policies

## 📖 Usage Guide

### Initial Setup

1. **Grant Camera Permissions**
   - When prompted, click "Allow" to enable webcam access
   - Ensure good lighting for optimal gesture recognition
   - Position yourself so your hand is visible in the camera frame

2. **Wait for Loading**
   - The application will load Three.js and MediaPipe models
   - A loading spinner indicates initialization progress
   - Once loaded, the tree will appear automatically

### Interacting with the Tree

#### Gesture Controls

| Gesture | Action | Description |
|---------|--------|-------------|
| ✋ **Open Hand** | SCATTER | Particles spread out in a sphere formation |
| ✊ **Fist** | TREE | Particles form the Christmas tree shape |
| 👌 **Pinch** | FOCUS | Zooms in on a randomly selected photo |
| 🖐️ **Hand Movement** | ROTATE | Rotate tree by moving hand position |

#### Photo Management

- **Upload Photos**: Click "Add Memories" button to upload images
- **Supported Formats**: JPG, PNG, GIF, WebP
- **Photo Display**: Uploaded photos appear as framed decorations on the tree
- **Focus Mode**: Use pinch gesture to zoom in on any photo

#### Keyboard Shortcuts

- `H` - Toggle UI visibility (hide/show controls)

### Tips for Best Experience

- **Lighting**: Ensure adequate lighting for accurate hand detection
- **Distance**: Keep your hand 1-3 feet from the camera
- **Background**: Use a contrasting background for better hand tracking
- **Performance**: Close other browser tabs for smoother performance

## 🏗️ Architecture

### Module Overview

The codebase follows a modular architecture with clear separation of concerns:

| Module | Responsibility |
|--------|---------------|
| `app.js` | Main application orchestrator, Three.js scene setup, render loop |
| `particleSystem.js` | Manages 4000+ particles, tree formation algorithms, animations |
| `visionController.js` | MediaPipe integration, gesture recognition, hand tracking |
| `assetGenerator.js` | Procedural texture generation (candy canes, default photos) |
| `state.js` | Global application state (mode, rotation, photo index) |

### Key Design Patterns

- **ES6 Modules**: Clean import/export structure
- **Class-Based Architecture**: Object-oriented design for maintainability
- **State Management**: Centralized state object for cross-module communication
- **Separation of Concerns**: Each module handles a specific domain

### Performance Optimizations

- **Particle System**: Efficient geometry reuse and material sharing
- **LERP Interpolation**: Smooth animations using linear interpolation
- **Post-Processing**: Optimized bloom pass with configurable thresholds
- **WebGL Rendering**: Hardware-accelerated 3D graphics

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| [Three.js](https://threejs.org/) | 0.160.0 | 3D graphics and WebGL rendering |
| [MediaPipe](https://mediapipe.dev/) | 0.10.3 | Hand landmark detection and gesture recognition |
| ES6 Modules | Native | Modern JavaScript module system |
| CSS3 | Native | Styling with CSS variables and modern features |
| WebGL 2.0 | Native | Hardware-accelerated 3D graphics |

### Dependencies

All dependencies are loaded via CDN using ES6 import maps:
- No build step required
- No npm install needed for runtime
- Fast development iteration

## 🌐 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| **Chrome/Edge** | ✅ Full | Recommended - Best MediaPipe support |
| **Firefox** | ✅ Full | Good WebGL and MediaPipe support |
| **Safari** | ⚠️ Limited | MediaPipe may have reduced accuracy |
| **Mobile** | ⚠️ Partial | Limited gesture recognition, no webcam access |

### Requirements

- WebGL 2.0 support
- ES6 module support
- MediaStream API (for webcam)
- Modern JavaScript features (async/await, classes)

## 🔧 Troubleshooting

### Common Issues

#### Camera Not Working
- **Issue**: Webcam access denied or not detected
- **Solution**: 
  - Check browser permissions in settings
  - Ensure no other application is using the camera
  - Try refreshing the page and granting permissions again

#### Gestures Not Recognized
- **Issue**: Hand gestures not being detected
- **Solution**:
  - Improve lighting conditions
  - Ensure hand is fully visible in frame
  - Move closer to camera (1-3 feet)
  - Use a contrasting background

#### Poor Performance
- **Issue**: Laggy animations or low frame rate
- **Solution**:
  - Close other browser tabs
  - Reduce browser zoom level
  - Update graphics drivers
  - Use Chrome/Edge for best performance

#### Module Import Errors
- **Issue**: "Failed to resolve module" errors
- **Solution**:
  - Ensure you're serving via HTTP/HTTPS (not file://)
  - Check browser console for specific import errors
  - Verify import map is correctly configured in index.html

#### Tree Not Appearing
- **Issue**: Black screen or no tree visible
- **Solution**:
  - Check browser console for WebGL errors
  - Verify graphics drivers are up to date
  - Try a different browser
  - Check that all CDN resources are accessible

## 💻 Development

### Code Structure

The codebase is organized into modular ES6 classes:

```javascript
// Main entry point
import { App } from './js/app.js';
new App();

// State management
import { STATE } from './js/state.js';

// Particle system
import { ParticleSystem } from './js/particleSystem.js';

// Vision controller
import { VisionController } from './js/visionController.js';
```

### Key Classes

- **`App`**: Main application orchestrator
  - Initializes Three.js scene, camera, renderer
  - Sets up lighting and post-processing
  - Manages render loop and UI events

- **`ParticleSystem`**: Manages all 3D particles
  - Handles tree formation algorithms
  - Manages scatter and focus modes
  - Updates particle positions and rotations

- **`VisionController`**: Handles computer vision
  - Initializes MediaPipe HandLandmarker
  - Processes video frames for gesture recognition
  - Updates global state based on gestures

- **`AssetGenerator`**: Utility for asset creation
  - Generates procedural textures
  - Creates default placeholder images

### Development Tips

- **Debugging**: Use browser DevTools console for logging
- **Performance**: Monitor FPS using browser performance tools
- **Testing**: Test gestures in different lighting conditions
- **Modularity**: Each module can be modified independently

### Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/) for the amazing 3D graphics library
- [MediaPipe](https://mediapipe.dev/) for hand gesture recognition
- Google Fonts for the Cinzel typeface

## 📌 Notes

- The webcam video element is hidden but still active for gesture recognition
- The application uses CDN-hosted libraries - no build step required
- All dependencies are loaded via ES6 import maps
- Default photo texture displays "JOYEUX NOEL" (French for "Merry Christmas")
- Particle count: ~4000 particles (1500 decorations + 2500 dust particles)

