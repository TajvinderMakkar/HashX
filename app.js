// Main Application Logic
(function() {
  'use strict';

  // State management
  const state = {
    algorithm: 'SHA-256',
    inputType: 'text',
    textInput: '',
    fileInput: null,
    rounds: 1,
    useSalt: false,
    salt: '',
    useHmac: false,
    hmacKey: '',
    currentHash: ''
  };

  // DOM Elements
  const elements = {
    textTab: document.querySelector('[data-tab="text"]'),
    fileTab: document.querySelector('[data-tab="file"]'),
    textTabContent: document.getElementById('text-tab'),
    fileTabContent: document.getElementById('file-tab'),
    textInput: document.getElementById('text-input'),
    textLength: document.getElementById('text-length'),
    fileInput: document.getElementById('file-input'),
    fileDropZone: document.getElementById('file-drop-zone'),
    browseBtn: document.getElementById('browse-btn'),
    fileInfo: document.getElementById('file-info'),
    fileName: document.getElementById('file-name'),
    fileSize: document.getElementById('file-size'),
    clearFile: document.getElementById('clear-file'),
    algoButtons: document.querySelectorAll('.algo-btn'),
    advancedToggle: document.getElementById('advanced-toggle'),
    advancedContent: document.getElementById('advanced-content'),
    roundsInput: document.getElementById('rounds-input'),
    roundsUp: document.getElementById('rounds-up'),
    roundsDown: document.getElementById('rounds-down'),
    saltToggle: document.getElementById('salt-toggle'),
    saltInput: document.getElementById('salt-input'),
    hmacToggle: document.getElementById('hmac-toggle'),
    hmacInput: document.getElementById('hmac-input'),
    hashBtn: document.getElementById('hash-btn'),
    hashText: document.getElementById('hash-text'),
    hashMetadata: document.getElementById('hash-metadata'),
    resultAlgo: document.getElementById('result-algo'),
    resultLength: document.getElementById('result-length'),
    resultTime: document.getElementById('result-time'),
    copyBtn: document.getElementById('copy-btn'),
    downloadBtn: document.getElementById('download-btn'),
    compareInput: document.getElementById('compare-input'),
    compareResult: document.getElementById('compare-result'),
    progressOverlay: document.getElementById('progress-overlay')
  };

  // Tab switching
  function switchTab(tabName) {
    state.inputType = tabName;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.toggle('active', content.id === `${tabName}-tab`);
    });
  }

  elements.textTab.addEventListener('click', () => switchTab('text'));
  elements.fileTab.addEventListener('click', () => switchTab('file'));

  elements.textInput.addEventListener('input', (e) => {
    state.textInput = e.target.value;
    elements.textLength.textContent = `${e.target.value.length} characters`;
  });

  // File handling
  elements.browseBtn.addEventListener('click', () => elements.fileInput.click());
  elements.fileInput.addEventListener('change', handleFileSelect);
  elements.clearFile.addEventListener('click', clearFile);

  elements.fileDropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    elements.fileDropZone.classList.add('drag-over');
  });

  elements.fileDropZone.addEventListener('dragleave', () => {
    elements.fileDropZone.classList.remove('drag-over');
  });

  elements.fileDropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    elements.fileDropZone.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  });

  function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) handleFile(file);
  }

  function handleFile(file) {
    state.fileInput = file;
    elements.fileName.textContent = file.name;
    elements.fileSize.textContent = formatFileSize(file.size);
    elements.fileDropZone.style.display = 'none';
    elements.fileInfo.classList.remove('hidden');
  }

  function clearFile() {
    state.fileInput = null;
    elements.fileInput.value = '';
    elements.fileDropZone.style.display = '';
    elements.fileInfo.classList.add('hidden');
  }

  function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  // Algorithm selection
  elements.algoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      elements.algoButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.algorithm = btn.dataset.algo;
    });
  });

  // Advanced options
  elements.advancedToggle.addEventListener('click', () => {
    const isActive = elements.advancedToggle.classList.toggle('active');
    elements.advancedContent.classList.toggle('active', isActive);
  });

  elements.roundsUp.addEventListener('click', () => {
    const val = Math.min(10000, parseInt(elements.roundsInput.value) + 1);
    elements.roundsInput.value = val;
    state.rounds = val;
  });

  elements.roundsDown.addEventListener('click', () => {
    const val = Math.max(1, parseInt(elements.roundsInput.value) - 1);
    elements.roundsInput.value = val;
    state.rounds = val;
  });

  elements.roundsInput.addEventListener('input', (e) => {
    state.rounds = Math.max(1, Math.min(10000, parseInt(e.target.value) || 1));
  });

  elements.saltToggle.addEventListener('change', (e) => {
    state.useSalt = e.target.checked;
    elements.saltInput.disabled = !e.target.checked;
  });

  elements.saltInput.addEventListener('input', (e) => {
    state.salt = e.target.value;
  });

  elements.hmacToggle.addEventListener('change', (e) => {
    state.useHmac = e.target.checked;
    elements.hmacInput.disabled = !e.target.checked;
  });

  elements.hmacInput.addEventListener('input', (e) => {
    state.hmacKey = e.target.value;
  });

  // Hash generation
  elements.hashBtn.addEventListener('click', generateHash);

  async function generateHash() {
    let data;

    if (state.inputType === 'text') {
      if (!state.textInput) {
        alert('Please enter text to hash');
        return;
      }
      data = state.textInput;
    } else {
      if (!state.fileInput) {
        alert('Please select a file to hash');
        return;
      }
      const arrayBuffer = await state.fileInput.arrayBuffer();
      data = new Uint8Array(arrayBuffer);
    }

    elements.progressOverlay.classList.remove('hidden');

    try {
      const startTime = performance.now();

      const hash = await CryptoEngine.hash(data, state.algorithm, {
        rounds: state.rounds,
        salt: state.salt,
        useSalt: state.useSalt,
        hmacKey: state.hmacKey,
        useHmac: state.useHmac
      });

      const endTime = performance.now();
      const duration = ((endTime - startTime) / 1000).toFixed(3);

      state.currentHash = hash;
      elements.hashText.textContent = hash;
      elements.resultAlgo.textContent = state.algorithm;
      elements.resultLength.textContent = `${hash.length} chars`;
      elements.resultTime.textContent = `${duration}s`;
      elements.hashMetadata.classList.remove('hidden');

      checkComparison();
    } catch (error) {
      console.error('Hash generation failed:', error);
      alert('Hash generation failed: ' + error.message);
    } finally {
      elements.progressOverlay.classList.add('hidden');
    }
  }

  // Copy to clipboard
  elements.copyBtn.addEventListener('click', async () => {
    if (!state.currentHash) return;

    try {
      await navigator.clipboard.writeText(state.currentHash);
      const icon = elements.copyBtn.querySelector('.material-symbols-outlined');
      const originalText = icon.textContent;
      icon.textContent = 'check';
      setTimeout(() => {
        icon.textContent = originalText;
      }, 2000);
    } catch (error) {
      alert('Failed to copy to clipboard');
    }
  });

  // Download hash
  elements.downloadBtn.addEventListener('click', () => {
    if (!state.currentHash) return;

    const blob = new Blob([state.currentHash], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hash_${state.algorithm}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Hash comparison
  elements.compareInput.addEventListener('input', checkComparison);

  function checkComparison() {
    const compareValue = elements.compareInput.value.trim();
    
    if (!compareValue || !state.currentHash) {
      elements.compareResult.classList.add('hidden');
      return;
    }

    const isMatch = compareValue.toLowerCase() === state.currentHash.toLowerCase();
    elements.compareResult.classList.remove('hidden');
    elements.compareResult.classList.toggle('match', isMatch);
    elements.compareResult.classList.toggle('no-match', !isMatch);

    const icon = elements.compareResult.querySelector('.material-symbols-outlined');
    const text = elements.compareResult.querySelector('.compare-text');

    if (isMatch) {
      icon.textContent = 'check_circle';
      text.textContent = 'Hashes match!';
    } else {
      icon.textContent = 'cancel';
      text.textContent = 'Hashes do not match';
    }
  }
})();

