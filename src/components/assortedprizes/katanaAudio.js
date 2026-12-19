let audioCtx = null;
let masterBus = null;
let scrapeBuf = null;
let airBuf = null;
let listenersBound = false;

export function initKatanaAudio() {
  if (typeof window === "undefined") return;
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC({ latencyHint: "interactive" });
    }
    if (!masterBus) {
      const ceiling = audioCtx.createBiquadFilter();
      ceiling.type = "lowpass";
      ceiling.frequency.value = 9200;
      const limiter = audioCtx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.ratio.value = 8;
      const gain = audioCtx.createGain();
      gain.gain.value = 0.8;
      ceiling.connect(limiter);
      limiter.connect(gain);
      gain.connect(audioCtx.destination);
      masterBus = ceiling;
    }
    if (!scrapeBuf) {
      const len = Math.floor(audioCtx.sampleRate * 0.3);
      scrapeBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = scrapeBuf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const p = i / len;
        const grit = (Math.random() * 2 - 1) * (0.55 + 0.45 * Math.sin(i * 0.41));
        const env = Math.min(1, p * 65) * Math.pow(1 - p, 1.25);
        data[i] = Math.max(-1, Math.min(1, grit * env * (i < 120 ? 1.4 : 1)));
      }
    }
    if (!airBuf) {
      const len = Math.floor(audioCtx.sampleRate * 0.14);
      airBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = airBuf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const p = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - p, 1.7) * Math.min(1, p * 75);
      }
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch {
    // Ignore audio initialization failures when autoplay is blocked.
  }
}

export function bindKatanaAudioUnlock() {
  if (typeof window === "undefined" || listenersBound) return;
  listenersBound = true;
  ["pointerdown", "touchstart", "keydown"].forEach((ev) => {
    window.addEventListener(ev, initKatanaAudio, { once: true, passive: true });
  });
}

function playSlash(startTime, pitch = 1, panDir = 1) {
  const panner = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;
  if (panner) {
    panner.pan.setValueAtTime(-0.78 * panDir, startTime);
    panner.pan.linearRampToValueAtTime(0.78 * panDir, startTime + 0.26);
    panner.connect(masterBus);
  }
  const dest = panner || masterBus;

  const bite = audioCtx.createOscillator();
  const biteGain = audioCtx.createGain();
  bite.type = "triangle";
  bite.frequency.setValueAtTime(1650 * pitch, startTime);
  bite.frequency.exponentialRampToValueAtTime(620 * pitch, startTime + 0.018);
  biteGain.gain.setValueAtTime(0.36, startTime);
  biteGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.02);
  bite.connect(biteGain);
  biteGain.connect(dest);
  bite.start(startTime);
  bite.stop(startTime + 0.022);

  const scrape = audioCtx.createBufferSource();
  scrape.buffer = scrapeBuf;
  const bp = audioCtx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 9.5;
  bp.frequency.setValueAtTime(2800 * pitch, startTime);
  bp.frequency.exponentialRampToValueAtTime(6400 * pitch, startTime + 0.19);
  const sGain = audioCtx.createGain();
  sGain.gain.setValueAtTime(0.85, startTime);
  sGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
  scrape.connect(bp);
  bp.connect(sGain);
  sGain.connect(dest);
  scrape.start(startTime);

  [[3120, 0.055, 0.34], [4980, 0.032, 0.22], [6840, 0.02, 0.16]].forEach(([freq, amp, dec]) => {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.frequency.setValueAtTime(freq * pitch * 0.94, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq * pitch, startTime + 0.09);
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(amp, startTime + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dec);
    osc.connect(g);
    g.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + dec + 0.02);
  });

  const airStart = startTime + 0.03;
  const air = audioCtx.createBufferSource();
  air.buffer = airBuf;
  const af = audioCtx.createBiquadFilter();
  af.type = "bandpass";
  af.Q.value = 3.2;
  af.frequency.setValueAtTime(1250 * pitch, airStart);
  af.frequency.exponentialRampToValueAtTime(4200 * pitch, airStart + 0.045);
  const ag = audioCtx.createGain();
  ag.gain.setValueAtTime(0.6, airStart);
  ag.gain.exponentialRampToValueAtTime(0.001, airStart + 0.14);
  air.connect(af);
  af.connect(ag);
  ag.connect(dest);
  air.start(airStart);
}

export function playKatanaSlash(doubleSlash = false) {
  initKatanaAudio();
  if (!audioCtx || audioCtx.state !== "running" || !scrapeBuf) return;
  const now = audioCtx.currentTime;
  playSlash(now, 1.0, 1);
  if (doubleSlash) playSlash(now + 0.14, 1.12, -1);
}
