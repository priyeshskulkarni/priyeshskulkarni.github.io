/* Zero-dependency pure-JS ISO/IEC 18004 QR Code SVG Generator (Versions 1-6, Byte Mode, ECC-L).
 * Runs 100% offline & CSP-safe with no external CDN calls — produces real scannable QR SVGs.
 */
'use strict';

window.MiniQR = (() => {
  // GF(256) log/exp tables with primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11d)
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGenPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenPoly(ecLen);
    const out = new Uint8Array(data.length + ecLen);
    out.set(data);
    for (let i = 0; i < data.length; i++) {
      const factor = out[i];
      if (factor !== 0) {
        for (let j = 0; j < gen.length; j++) {
          out[i + j] ^= gfMul(gen[j], factor);
        }
      }
    }
    return out.slice(data.length);
  }

  // Version specs for ECC-L (single RS block for v1-v5, 2 blocks for v6)
  // [version, size, totalDataCW, ecCWPerBlock, blocks, alignCenters]
  const SPECS = [
    [1, 21, 19, 7, 1, []],
    [2, 25, 34, 10, 1, [6, 18]],
    [3, 29, 55, 15, 1, [6, 22]],
    [4, 33, 80, 20, 1, [6, 26]],
    [5, 37, 108, 26, 1, [6, 30]],
    [6, 41, 136, 18, 2, [6, 34]],
  ];

  // Format bits for ECC-L (01) + Mask 0 (000) -> 5-bit data = 01000, BCH + XOR 101010000010010 = 0x77c4 (111011111000100)
  const FORMAT_L_M0 = 0x77c4;

  function toUtf8Bytes(str) {
    return Array.from(new TextEncoder().encode(str));
  }

  function makeMatrix(text) {
    let bytes = toUtf8Bytes(text);
    let spec = SPECS.find(s => bytes.length + 2 <= s[2]);
    if (!spec) {
      bytes = bytes.slice(0, SPECS[SPECS.length - 1][2] - 2);
      spec = SPECS[SPECS.length - 1];
    }
    const [ver, size, dataCW, ecPerBlock, numBlocks, aligns] = spec;

    // Build bit stream: Byte mode (0100) + 8-bit length + bytes + terminator + pad
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    bytes.forEach(b => pushBits(b, 8));
    for (let i = 0; i < 4 && bits.length < dataCW * 8; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      codewords.push(b);
    }
    const padBytes = [0xec, 0x11];
    let pIdx = 0;
    while (codewords.length < dataCW) {
      codewords.push(padBytes[pIdx % 2]);
      pIdx++;
    }

    // Split into blocks (equal size for v1-v6 ECC-L) and interleave
    const blockLen = dataCW / numBlocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < numBlocks; b++) {
      const slice = Uint8Array.from(codewords.slice(b * blockLen, (b + 1) * blockLen));
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecPerBlock));
    }

    const finalBits = [];
    for (let i = 0; i < blockLen; i++) {
      for (let b = 0; b < numBlocks; b++) {
        const v = dataBlocks[b][i];
        for (let k = 7; k >= 0; k--) finalBits.push((v >>> k) & 1);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < numBlocks; b++) {
        const v = ecBlocks[b][i];
        for (let k = 7; k >= 0; k--) finalBits.push((v >>> k) & 1);
      }
    }

    const mat = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, dark) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      mat[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    // Finder patterns + separators
    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr;
          const c = tc + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const on = (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setMod(r, c, on);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setMod(6, i, i % 2 === 0);
      setMod(i, 6, i % 2 === 0);
    }

    // Alignment patterns (v2+)
    for (const ar of aligns) {
      for (const ac of aligns) {
        if (isFunc[ar][ac]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setMod(ar + dr, ac + dc, on);
          }
        }
      }
    }

    // Reserve format areas + dark module
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        setMod(8, i, 0);
        setMod(i, 8, 0);
      }
    }
    for (let i = size - 8; i < size; i++) {
      setMod(8, i, 0);
      setMod(i, 8, 0);
    }
    setMod(size - 8, 8, 1);

    // Place data + EC bits in standard zig-zag with Mask 0: (r + c) % 2 === 0
    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let i = 0; i < size; i++) {
        const r = upward ? (size - 1 - i) : i;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!isFunc[r][c]) {
            const bit = bitIdx < finalBits.length ? finalBits[bitIdx++] : 0;
            mat[r][c] = ((r + c) % 2 === 0) ? (bit ^ 1) : bit;
          }
        }
      }
      upward = !upward;
    }

    // Write 15-bit format info (ECC-L, Mask 0)
    for (let i = 0; i < 15; i++) {
      const bit = (FORMAT_L_M0 >>> i) & 1;
      // Copy 1 (around top-left)
      if (i < 6) mat[i][8] = bit;
      else if (i === 6) mat[7][8] = bit;
      else if (i === 7) mat[8][8] = bit;
      else if (i === 8) mat[8][7] = bit;
      else mat[8][14 - i] = bit;
      // Copy 2 (top-right and bottom-left)
      if (i < 8) mat[8][size - 1 - i] = bit;
      else mat[size - 15 + i][8] = bit;
    }

    return { mat, size, version: ver };
  }

  function toSVG(text, label = 'QR Code') {
    const { mat, size } = makeMatrix(String(text || 'https://github.com/priyeshskulkarni'));
    const q = 3; // quiet zone
    const dim = size + q * 2;
    let d = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (mat[r][c]) d += `M${c + q},${r + q}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="${label.replace(/"/g, '')}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="#ffffff"/><path d="${d}" fill="#0f172a"/></svg>`;
  }

  return { toSVG };
})();
