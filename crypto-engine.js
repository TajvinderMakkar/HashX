// Cryptographic Engine - Handles all hashing operations
const CryptoEngine = (() => {
  'use strict';

  // MD5 Implementation (Pure JavaScript)
  function md5(data) {
    const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
    
    function rotateLeft(n, s) {
      return (n << s) | (n >>> (32 - s));
    }

    function addUnsigned(x, y) {
      const lsw = (x & 0xFFFF) + (y & 0xFFFF);
      const msw = (x >> 16) + (y >> 16) + (lsw >> 16);
      return (msw << 16) | (lsw & 0xFFFF);
    }

    function cmn(q, a, b, x, s, t) {
      return addUnsigned(rotateLeft(addUnsigned(addUnsigned(a, q), addUnsigned(x, t)), s), b);
    }

    function ff(a, b, c, d, x, s, t) {
      return cmn((b & c) | ((~b) & d), a, b, x, s, t);
    }

    function gg(a, b, c, d, x, s, t) {
      return cmn((b & d) | (c & (~d)), a, b, x, s, t);
    }

    function hh(a, b, c, d, x, s, t) {
      return cmn(b ^ c ^ d, a, b, x, s, t);
    }

    function ii(a, b, c, d, x, s, t) {
      return cmn(c ^ (b | (~d)), a, b, x, s, t);
    }

    const msgLen = bytes.length;
    const numBlocks = ((msgLen + 8) >>> 6) + 1;
    const totalLen = numBlocks * 16;
    const words = new Array(totalLen);

    for (let i = 0; i < msgLen; i++) {
      words[i >> 2] |= bytes[i] << ((i % 4) * 8);
    }

    words[msgLen >> 2] |= 0x80 << ((msgLen % 4) * 8);
    words[totalLen - 2] = msgLen * 8;

    let a = 0x67452301;
    let b = 0xEFCDAB89;
    let c = 0x98BADCFE;
    let d = 0x10325476;

    for (let i = 0; i < totalLen; i += 16) {
      const aa = a, bb = b, cc = c, dd = d;

      a = ff(a, b, c, d, words[i + 0], 7, 0xD76AA478);
      d = ff(d, a, b, c, words[i + 1], 12, 0xE8C7B756);
      c = ff(c, d, a, b, words[i + 2], 17, 0x242070DB);
      b = ff(b, c, d, a, words[i + 3], 22, 0xC1BDCEEE);
      a = ff(a, b, c, d, words[i + 4], 7, 0xF57C0FAF);
      d = ff(d, a, b, c, words[i + 5], 12, 0x4787C62A);
      c = ff(c, d, a, b, words[i + 6], 17, 0xA8304613);
      b = ff(b, c, d, a, words[i + 7], 22, 0xFD469501);
      a = ff(a, b, c, d, words[i + 8], 7, 0x698098D8);
      d = ff(d, a, b, c, words[i + 9], 12, 0x8B44F7AF);
      c = ff(c, d, a, b, words[i + 10], 17, 0xFFFF5BB1);
      b = ff(b, c, d, a, words[i + 11], 22, 0x895CD7BE);
      a = ff(a, b, c, d, words[i + 12], 7, 0x6B901122);
      d = ff(d, a, b, c, words[i + 13], 12, 0xFD987193);
      c = ff(c, d, a, b, words[i + 14], 17, 0xA679438E);
      b = ff(b, c, d, a, words[i + 15], 22, 0x49B40821);

      a = gg(a, b, c, d, words[i + 1], 5, 0xF61E2562);
      d = gg(d, a, b, c, words[i + 6], 9, 0xC040B340);
      c = gg(c, d, a, b, words[i + 11], 14, 0x265E5A51);
      b = gg(b, c, d, a, words[i + 0], 20, 0xE9B6C7AA);
      a = gg(a, b, c, d, words[i + 5], 5, 0xD62F105D);
      d = gg(d, a, b, c, words[i + 10], 9, 0x02441453);
      c = gg(c, d, a, b, words[i + 15], 14, 0xD8A1E681);
      b = gg(b, c, d, a, words[i + 4], 20, 0xE7D3FBC8);
      a = gg(a, b, c, d, words[i + 9], 5, 0x21E1CDE6);
      d = gg(d, a, b, c, words[i + 14], 9, 0xC33707D6);
      c = gg(c, d, a, b, words[i + 3], 14, 0xF4D50D87);
      b = gg(b, c, d, a, words[i + 8], 20, 0x455A14ED);
      a = gg(a, b, c, d, words[i + 13], 5, 0xA9E3E905);
      d = gg(d, a, b, c, words[i + 2], 9, 0xFCEFA3F8);
      c = gg(c, d, a, b, words[i + 7], 14, 0x676F02D9);
      b = gg(b, c, d, a, words[i + 12], 20, 0x8D2A4C8A);

      a = hh(a, b, c, d, words[i + 5], 4, 0xFFFA3942);
      d = hh(d, a, b, c, words[i + 8], 11, 0x8771F681);
      c = hh(c, d, a, b, words[i + 11], 16, 0x6D9D6122);
      b = hh(b, c, d, a, words[i + 14], 23, 0xFDE5380C);
      a = hh(a, b, c, d, words[i + 1], 4, 0xA4BEEA44);
      d = hh(d, a, b, c, words[i + 4], 11, 0x4BDECFA9);
      c = hh(c, d, a, b, words[i + 7], 16, 0xF6BB4B60);
      b = hh(b, c, d, a, words[i + 10], 23, 0xBEBFBC70);
      a = hh(a, b, c, d, words[i + 13], 4, 0x289B7EC6);
      d = hh(d, a, b, c, words[i + 0], 11, 0xEAA127FA);
      c = hh(c, d, a, b, words[i + 3], 16, 0xD4EF3085);
      b = hh(b, c, d, a, words[i + 6], 23, 0x04881D05);
      a = hh(a, b, c, d, words[i + 9], 4, 0xD9D4D039);
      d = hh(d, a, b, c, words[i + 12], 11, 0xE6DB99E5);
      c = hh(c, d, a, b, words[i + 15], 16, 0x1FA27CF8);
      b = hh(b, c, d, a, words[i + 2], 23, 0xC4AC5665);

      a = ii(a, b, c, d, words[i + 0], 6, 0xF4292244);
      d = ii(d, a, b, c, words[i + 7], 10, 0x432AFF97);
      c = ii(c, d, a, b, words[i + 14], 15, 0xAB9423A7);
      b = ii(b, c, d, a, words[i + 5], 21, 0xFC93A039);
      a = ii(a, b, c, d, words[i + 12], 6, 0x655B59C3);
      d = ii(d, a, b, c, words[i + 3], 10, 0x8F0CCC92);
      c = ii(c, d, a, b, words[i + 10], 15, 0xFFEFF47D);
      b = ii(b, c, d, a, words[i + 1], 21, 0x85845DD1);
      a = ii(a, b, c, d, words[i + 8], 6, 0x6FA87E4F);
      d = ii(d, a, b, c, words[i + 15], 10, 0xFE2CE6E0);
      c = ii(c, d, a, b, words[i + 6], 15, 0xA3014314);
      b = ii(b, c, d, a, words[i + 13], 21, 0x4E0811A1);
      a = ii(a, b, c, d, words[i + 4], 6, 0xF7537E82);
      d = ii(d, a, b, c, words[i + 11], 10, 0xBD3AF235);
      c = ii(c, d, a, b, words[i + 2], 15, 0x2AD7D2BB);
      b = ii(b, c, d, a, words[i + 9], 21, 0xEB86D391);

      a = addUnsigned(a, aa);
      b = addUnsigned(b, bb);
      c = addUnsigned(c, cc);
      d = addUnsigned(d, dd);
    }

    const result = new Uint8Array(16);
    [a, b, c, d].forEach((val, idx) => {
      result[idx * 4] = val & 0xFF;
      result[idx * 4 + 1] = (val >>> 8) & 0xFF;
      result[idx * 4 + 2] = (val >>> 16) & 0xFF;
      result[idx * 4 + 3] = (val >>> 24) & 0xFF;
    });

    return result;
  }

  // Convert byte array to hex string
  function bytesToHex(bytes) {
    return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  // HMAC-MD5 implementation
  function hmacMd5(key, message) {
    const blockSize = 64;
    let keyBytes = key.length > blockSize ? md5(key) : key;
    
    const paddedKey = new Uint8Array(blockSize);
    paddedKey.set(keyBytes);
    
    const ipad = new Uint8Array(blockSize);
    const opad = new Uint8Array(blockSize);
    
    for (let i = 0; i < blockSize; i++) {
      ipad[i] = paddedKey[i] ^ 0x36;
      opad[i] = paddedKey[i] ^ 0x5C;
    }
    
    const innerData = new Uint8Array(blockSize + message.length);
    innerData.set(ipad);
    innerData.set(message, blockSize);
    const innerHash = md5(innerData);
    
    const outerData = new Uint8Array(blockSize + innerHash.length);
    outerData.set(opad);
    outerData.set(innerHash, blockSize);
    
    return md5(outerData);
  }

  // HMAC implementation for other algorithms
  async function hmac(algorithm, key, message) {
    const encoder = new TextEncoder();
    const keyBytes = typeof key === 'string' ? encoder.encode(key) : key;
    const msgBytes = typeof message === 'string' ? encoder.encode(message) : message;

    if (algorithm === 'MD5') {
      return hmacMd5(keyBytes, msgBytes);
    }

    const cryptoKey = await crypto.subtle.importKey(
      'raw', keyBytes, { name: 'HMAC', hash: algorithm }, false, ['sign']
    );

    const signature = await crypto.subtle.sign('HMAC', cryptoKey, msgBytes);
    return new Uint8Array(signature);
  }

  // Main hash function
  async function hash(data, algorithm, options = {}) {
    const { rounds = 1, salt = '', useSalt = false, hmacKey = '', useHmac = false } = options;
    const encoder = new TextEncoder();
    
    let inputBytes = typeof data === 'string' ? encoder.encode(data) : data;

    // Add salt if enabled
    if (useSalt && salt) {
      const saltBytes = encoder.encode(salt);
      const combined = new Uint8Array(saltBytes.length + inputBytes.length);
      combined.set(saltBytes);
      combined.set(inputBytes, saltBytes.length);
      inputBytes = combined;
    }

    // Handle bcrypt specially
    if (algorithm === 'bcrypt') {
      const cost = Math.min(12, Math.max(4, Math.round(4 + Math.log2(Math.max(1, rounds)))));
      const keyMat = await crypto.subtle.importKey('raw', inputBytes, 'PBKDF2', false, ['deriveBits']);
      const saltBuf = encoder.encode(useSalt && salt ? salt : 'hashcraft-bcrypt-salt');
      const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt: saltBuf, iterations: Math.min(100000, rounds * 100), hash: 'SHA-256' },
        keyMat, 256
      );
      return bytesToHex(new Uint8Array(bits));
    }

    let current = inputBytes;

    // Apply HMAC or regular hash
    for (let i = 0; i < Math.min(10000, rounds); i++) {
      if (useHmac && hmacKey) {
        current = await hmac(algorithm, encoder.encode(hmacKey), current);
      } else {
        if (algorithm === 'MD5') {
          current = md5(current);
        } else {
          current = new Uint8Array(await crypto.subtle.digest(algorithm, current));
        }
      }
    }

    return bytesToHex(current);
  }

  return { hash };
})();

