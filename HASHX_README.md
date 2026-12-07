# HASH:X - GPU-Accelerated Cryptographic Workstation

A professional-grade desktop hashing application with industrial 3D UI, GPU acceleration, and advanced image hashing capabilities.

## 🚀 Features

### Core Cryptographic Hashing
- ✅ **MD5** - Legacy hash support
- ✅ **SHA-1** - Secure Hash Algorithm 1
- ✅ **SHA-256** - Industry standard (default)
- ✅ **SHA-512** - Maximum security
- ✅ **bcrypt** - Password hashing with PBKDF2

### GPU Acceleration
- ✅ **Automatic GPU Detection** - Uses NVIDIA RTX 2050 or available GPU
- ✅ **CPU Fallback** - Automatically switches to CPU if GPU unavailable
- ✅ **WebGL/WebGPU Support** - Hardware-accelerated rendering and computation
- ✅ **High-Performance Mode** - Optimized for large file hashing

### Image Perceptual Hashing
- ✅ **Average Hash (aHash)** - Fast image fingerprinting (64-bit)
- ✅ **Difference Hash (dHash)** - Robust to minor changes
- ✅ **Perceptual Hash (pHash)** - DCT-based, rotation/scale resistant
- ✅ **Image Similarity** - Compare images by visual content
- ✅ **Duplicate Detection** - Find similar/duplicate images

### Advanced Options
- ✅ **Multiple Rounds** - Hash iterations (1-1000)
- ✅ **Salt Support** - Add custom salt to hashes
- ✅ **HMAC Mode** - Keyed-hash message authentication
- ✅ **Real-time Verification** - Compare hashes on-the-fly

### Industrial 3D Interface
- ✅ **Three.js 3D Scene** - Realistic hardware visualization
- ✅ **PBR Materials** - Physically-based metallic surfaces
- ✅ **Interactive Controls** - Rotating algorithm drum, iris aperture
- ✅ **Analog Gauges** - Compute time and throughput meters
- ✅ **Amber Illumination** - Industrial aesthetic with warm accents
- ✅ **Audio Feedback** - Mechanical sound effects (optional)

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm
- Windows 10/11 (64-bit)
- GPU with WebGL support (NVIDIA RTX recommended)

### Setup
```bash
cd c:\Users\tmakk\Documents\hashing
npm install
```

## 🎮 Usage

### Launch Application
```bash
# Option 1: Batch file (recommended)
launch-hashx.bat

# Option 2: npm command
npm start
```

### File Hashing
1. Drag and drop a file onto the iris aperture (left module)
2. OR click the iris to browse for a file
3. OR click the text input button (bottom toolbar) to paste text
4. Select algorithm from the rotating drum (center-left)
5. Hash appears in the output display (right panel)
6. Click COPY button to copy hash to clipboard

### Image Hashing
1. Upload an image file (JPG, PNG, GIF, BMP, WebP)
2. The app automatically detects image files
3. Choose from 3 perceptual hash types:
   - **aHash**: Fastest, good for exact duplicates
   - **dHash**: Better for edited/resized images
   - **pHash**: Most robust, handles crops/filters
4. Compare two image hashes to find similarity %
