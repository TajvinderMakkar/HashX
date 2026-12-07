# GPU Hasher PRO - CUDA Accelerated Hashing Tool

**High-performance GPU-accelerated cryptographic hashing application using NVIDIA CUDA**

## 🚀 Features (20+)

### Core Algorithms
1. **MD5** - RFC 1321 compliant
2. **SHA-1** - RFC 3174 compliant  
3. **SHA-256** - RFC 6234 compliant
4. **SHA3-256** - FIPS 202 Keccak compliant
5. **ALL mode** - Hash with all 4 algorithms simultaneously

### Advanced Features
6. **HMAC support** - Keyed hashing for all algorithms
7. **Iterated rounds** - Chain hashing (e.g., SHA-256^2 for Bitcoin-style double hash)
8. **Salt mode** - Auto-prepend salt to every message
9. **UPPERCASE toggle** - Output hash formatting
10. **Verify mode** - MATCH/MISMATCH detection against expected hash

### GPU Capabilities
11. **Full CUDA acceleration** - Custom device kernels
12. **Multi-GPU support** - Auto-detects and splits batches
13. **Auto-optimized** - Best thread configuration
14. **Batch parallel** - Thousands of messages in parallel
15. **CPU fallback** - Works without NVIDIA GPU

### Unique Pro Features
16. **Chunk Scan** - Hash file in chunks, CSV map
17. **Dictionary/Wordlist mode** - Million+ hash/s
18. **Benchmark mode** - CPU vs GPU comparison
19. **Dark theme GUI** - Custom colors

### I/O & Export
20. **Drag & drop** - Drop files on window
21. **Multi-line batch text** - Each line = separate message
22. **Recursive folder scan** - Auto-batches
23. **Copy to clipboard**
24. **CSV export**
25. **JSON export**
26. **CLI mode** - certutil-style

---

## 📋 Requirements

- **Windows 10/11** (x64)
- **NVIDIA GPU** with CUDA support (optional)
- **CUDA Toolkit 11.5+**
- **Visual Studio 2019/2022**

---

## 🔨 Build Instructions

Open **x64 Native Tools Command Prompt for VS 2022**:

```cmd
nvcc -O3 -arch=native main.cu -o GpuHasher.exe -Xcompiler "/EHsc" -Xlinker /SUBSYSTEM:WINDOWS
```

**GPU architecture** (if native fails):
- RTX 40xx: `-arch=sm_89`
- RTX 30xx: `-arch=sm_86`
- RTX 20xx: `-arch=sm_75`
- GTX 10xx: `-arch=sm_61`

---

## ✅ Test Vectors

### Empty String
```
MD5:      d41d8cd98f00b204e9800998ecf8427e
SHA-1:    da39a3ee5e6b4b0d3255bfef95601890afd80709
SHA-256:  e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
SHA3-256: a7ffc6f8bf1ed76651c14756a061d662f580ff4de43b49fa82d80a4b80f8434a
```

### "abc"
```
MD5:      900150983cd24fb0d6963f7d28e17f72
SHA-1:    a9993e364706816aba3e25717850c26c9cd0d89d
SHA-256:  ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad
SHA3-256: 3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532
```

---

## 📖 Usage

### GUI Mode
- Select algorithm → type text → Hash Text
- Hash Files / Hash Folder / drag & drop
- **HMAC:** Check + enter key
- **Rounds:** Enter N for hash^N
- **Chunk Scan:** Select file + chunk size
- **Wordlist:** Select file + optional target hash
- **Benchmark:** Compare CPU vs GPU

### CLI Mode
```cmd
GpuHasher.exe -a sha256 file.txt
GpuHasher.exe -a md5 document.pdf
```

---

## 🐛 Troubleshooting

**"No CUDA device"** → Install NVIDIA driver  
**Build error** → Use `.cu` extension  
**Slow GPU** → Normal for <100 items (overhead)

---

**Enjoy! 🚀**
