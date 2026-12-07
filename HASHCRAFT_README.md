# HashCraft - Cryptographic Hashing Tool

A modern, clean, and fully-featured web-based cryptographic hashing application built with vanilla JavaScript.

## Features

### Core Functionality
- ✅ **Multiple Hash Algorithms**: MD5, SHA-1, SHA-256, SHA-384, SHA-512, bcrypt
- ✅ **Dual Input Modes**: Text input and file upload support
- ✅ **Drag & Drop**: Easy file hashing with drag-and-drop interface
- ✅ **Real-time Character Count**: Live feedback for text input

### Advanced Options
- ✅ **Multiple Iterations**: Hash data 1-10,000 times
- ✅ **Salt Support**: Add custom salt to your hashes
- ✅ **HMAC Mode**: Generate keyed-hash message authentication codes
- ✅ **Configurable Options**: Toggle advanced features on/off

### Results & Validation
- ✅ **Hash Comparison**: Compare generated hash with expected value
- ✅ **Copy to Clipboard**: One-click copy functionality
- ✅ **Download Hash**: Save hash results as text file
- ✅ **Performance Metrics**: View algorithm, length, and execution time
- ✅ **Visual Feedback**: Match/no-match indicators for comparisons

### User Experience
- ✅ **Modern UI**: Clean, dark-themed interface with gradient accents
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile
- ✅ **Progress Indicator**: Visual feedback during hash generation
- ✅ **Smooth Animations**: Polished transitions and interactions
- ✅ **Material Icons**: Professional iconography throughout

## Technical Details

### Security
- **Client-Side Only**: All hashing is performed locally in the browser
- **No Data Transmission**: Your data never leaves your device
- **Web Crypto API**: Uses native browser cryptography where possible
- **Custom MD5**: Pure JavaScript MD5 implementation for compatibility

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## File Structure

```
hashing/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and responsive design
├── crypto-engine.js    # Cryptographic algorithms implementation
└── app.js             # Application logic and event handlers
```

## Usage

### Text Hashing
1. Select the "Text" tab (default)
2. Enter or paste your text
3. Choose an algorithm (SHA-256 is selected by default)
4. Click "Generate Hash"

### File Hashing
1. Select the "File" tab
2. Drag and drop a file or click "Browse Files"
3. Choose an algorithm
4. Click "Generate Hash"

### Advanced Options
1. Click "Advanced Options" to expand
2. Configure iterations/rounds (for multiple hashing passes)
3. Enable Salt and enter a custom salt value
4. Enable HMAC and enter a secret key
5. Click "Generate Hash"

### Hash Comparison
1. After generating a hash, scroll to the comparison section
2. Paste the expected hash value
3. The tool will automatically show if hashes match or not

## Examples

### Basic SHA-256 Hash
- Input: `Hello, World!`
- Output: `dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f`

### MD5 with Salt
- Input: `password123`
- Salt: `random_salt`
- Output: `[hash based on salt + input]`

### HMAC-SHA256
- Input: `message`
- Key: `secret_key`
- Output: `[authenticated hash]`

## Development

The application is built with:
- Pure JavaScript (ES6+)
- CSS3 with CSS Variables
- HTML5
- Web Crypto API
- No external dependencies (except Google Fonts and Material Icons CDN)

## License

This is an independent implementation created for educational and practical use.

## Credits

Developed with modern web standards and best practices.
