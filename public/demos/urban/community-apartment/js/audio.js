// Small, local Web Audio cues. Context creation and playback are gesture-driven.
export function createAudio() {
  let context = null;
  let master = null;
  let resumePromise = null;
  let state = 'not-started';
  let muted = false;
  let disposed = false;
  let dragSource = null;
  const history = [];
  const stats = { dragStarts: 0, dragStops: 0, movementPulses: 0, doorOpens: 0, doorCloses: 0, unlockAttempts: 0 };

  function record(kind, detail = {}) {
    history.push({ kind, at: Date.now(), ...detail });
    if (history.length > 48) history.shift();
  }

  async function unlock() {
    if (disposed) return false;
    stats.unlockAttempts++;
    if (resumePromise) return resumePromise;
    resumePromise = (async () => {
      try {
        if (!context) {
          const Constructor = window.AudioContext || window.webkitAudioContext;
          if (!Constructor) { state = 'unavailable'; return false; }
          context = new Constructor();
          master = context.createGain();
          master.gain.value = 0;
          master.connect(context.destination);
          state = context.state;
        }
        if (context.state !== 'running') await context.resume();
        state = context.state;
        if (state !== 'running') return false;
        master.gain.cancelScheduledValues(context.currentTime);
        master.gain.setTargetAtTime(muted ? 0 : .48, context.currentTime, .035);
        return true;
      } catch (error) {
        state = 'blocked';
        record('audio-unavailable', { message: String(error) });
        return false;
      } finally {
        resumePromise = null;
      }
    })();
    return resumePromise;
  }

  function outputTone(frequency, endFrequency, duration, volume, type = 'triangle', delay = 0) {
    if (!context || context.state !== 'running' || muted || disposed) return;
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.linearRampToValueAtTime(Math.max(20, endFrequency), start + duration);
    const gain = context.createGain();
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + Math.min(duration * .15, .035));
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(gain).connect(master);
    oscillator.start(start);
    oscillator.stop(start + duration + .035);
    oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  }

  function noiseBuffer(duration) {
    const length = Math.floor(context.sampleRate * duration);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let drift = 0;
    for (let k = 0; k < length; k++) {
      drift = (drift + (Math.random() * 2 - 1) * .024) / 1.024;
      samples[k] = drift * (1 - k / length);
    }
    return buffer;
  }

  function startDrag() {
    stats.dragStarts++;
    void unlock().then(ready => {
      if (!ready || muted || disposed) return;
      if (dragSource) return;
      record('drag-start');
      const source = context.createBufferSource();
      source.buffer = noiseBuffer(.2);
      source.loop = true;
      const filter = context.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 340;
      filter.Q.value = .9;
      const gain = context.createGain();
      gain.gain.value = .0001;
      source.connect(filter).connect(gain).connect(master);
      source.start();
      dragSource = { source, gain, filter };
      gain.gain.setTargetAtTime(.020, context.currentTime, .055);
    }).catch(() => {});
  }

  function dragVelocity(value) {
    stats.movementPulses++;
    if (!dragSource || !context || context.state !== 'running') return;
    const velocity = Math.max(.15, Math.min(1, Math.abs(value)));
    dragSource.filter.frequency.setTargetAtTime(210 + velocity * 680, context.currentTime, .09);
    dragSource.gain.gain.setTargetAtTime(.008 + velocity * .025, context.currentTime, .08);
  }

  function stopDrag() {
    stats.dragStops++;
    record('drag-stop');
    if (dragSource && context) {
      dragSource.gain.gain.cancelScheduledValues(context.currentTime);
      dragSource.gain.gain.setTargetAtTime(.0001, context.currentTime, .055);
      const old = dragSource;
      dragSource = null;
      setTimeout(() => { try { old.source.stop(); old.source.disconnect(); old.filter.disconnect(); old.gain.disconnect(); } catch {} }, 110);
    }
  }

  function door(opening) {
    if (muted || disposed) return;
    stats[opening ? 'doorOpens' : 'doorCloses']++;
    record(opening ? 'door-open' : 'door-close');
    void unlock().then(ready => {
      if (!ready || muted || disposed) return;
      outputTone(690, 345, .36, .055, 'triangle');
      outputTone(opening ? 225 : 276, .9 * 145, .13, .031, 'sine', .10);
    }).catch(() => {});
  }

  function setMuted(value) {
    muted = Boolean(value);
    if (!context || !master) return;
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(muted ? 0 : .48, context.currentTime, .045);
    if (!muted) void unlock().catch(() => {});
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    stopDrag();
    if (context && context.state !== 'closed') void context.close().catch(() => {});
    resumePromise = null;
  }

  return {
    unlock,
    startDrag,
    dragVelocity,
    stopDrag,
    door,
    setMuted,
    dispose,
    getState() {
      return {
        state,
        muted,
        masterGain: master?.gain.value ?? 0,
        contextState: context?.state || 'not-created',
        dragActive: Boolean(dragSource),
        history: history.map(item => ({ ...item })),
        ...stats,
      };
    },
  };
}
