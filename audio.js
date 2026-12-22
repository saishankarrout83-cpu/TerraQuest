// TerraQuest — Lightweight Web Audio feedback cues (no external audio files needed)

(function () {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = "sine", gainVal = 0.06, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  window.TQ_AUDIO = {
    setMuted(val) {
      muted = Boolean(val);
    },
    isMuted() {
      return muted;
    },
    check() {
      tone(587.33, 0.11, "triangle", 0.06, 0);
      tone(880, 0.16, "triangle", 0.055, 0.065);
    },
    accept() {
      tone(392, 0.12, "triangle", 0.06, 0);
      tone(523.25, 0.14, "triangle", 0.06, 0.08);
      tone(659.25, 0.22, "sine", 0.06, 0.16);
    },
    spark() {
      tone(523.25, 0.07, "sine", 0.05, 0);
      tone(659.25, 0.07, "sine", 0.05, 0.05);
      tone(783.99, 0.09, "sine", 0.05, 0.1);
      tone(1046.5, 0.16, "triangle", 0.05, 0.15);
    },
    ship() {
      tone(523.25, 0.18, "triangle", 0.07, 0);
      tone(659.25, 0.18, "triangle", 0.07, 0.09);
      tone(783.99, 0.22, "triangle", 0.07, 0.18);
      tone(1046.5, 0.42, "sine", 0.08, 0.28);
    },
    badge() {
      tone(659.25, 0.14, "sine", 0.06, 0);
      tone(987.77, 0.28, "triangle", 0.065, 0.09);
    },
    click() {
      tone(440, 0.045, "sine", 0.025, 0);
    }
  };
})();
