/**
 * Rebecca's Mystery — Sintetizador de Áudio Ambiente (Web Audio API)
 * Cria uma paisagem sonora sutil, misteriosa e cinematográfica
 * sem depender de arquivos pesados externos.
 */

class AmbientSoundEngine {
  constructor() {
    this.audioCtx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.oscillators = [];
    this.filter = null;
    this.noiseNode = null;
  }

  init() {
    if (this.audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.audioCtx = new AudioContext();

    // Master Gain
    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.setValueAtTime(0, this.audioCtx.currentTime);

    // Filtro Passa-Baixa suave para criar um som atmosférico e envolvente
    this.filter = this.audioCtx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(520, this.audioCtx.currentTime);

    this.filter.connect(this.masterGain);
    this.masterGain.connect(this.audioCtx.destination);
  }

  start() {
    this.init();
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    // Limpa osciladores anteriores se houver
    this.oscillators.forEach(node => {
      try { node.stop(); node.disconnect(); } catch (e) {}
    });
    this.oscillators = [];

    // Frequências para o acorde atmosférico da Saint Claire (Ré menor sutil)
    const frequencies = [146.83, 220.00, 261.63, 329.63]; // D3, A3, C4, E4

    frequencies.forEach((freq, idx) => {
      const osc = this.audioCtx.createOscillator();
      const oscGain = this.audioCtx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), this.audioCtx.currentTime);

      // Leve LFO para oscilação lenta
      const lfo = this.audioCtx.createOscillator();
      const lfoGain = this.audioCtx.createGain();
      lfo.frequency.setValueAtTime(0.08 + idx * 0.02, this.audioCtx.currentTime);
      lfoGain.gain.setValueAtTime(1.2, this.audioCtx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      oscGain.gain.setValueAtTime(0.14 / (idx + 1), this.audioCtx.currentTime);

      osc.connect(oscGain);
      oscGain.connect(this.filter);
      osc.start();

      this.oscillators.push(osc, lfo);
    });

    // Fade-in suave de 1.5 segundos
    this.masterGain.gain.cancelScheduledValues(this.audioCtx.currentTime);
    this.masterGain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.38, this.audioCtx.currentTime + 1.5);

    this.isPlaying = true;
  }

  stop() {
    if (!this.audioCtx || !this.isPlaying) return;
    this.isPlaying = false;

    // Fade-out suave de 0.8 segundos
    this.masterGain.gain.cancelScheduledValues(this.audioCtx.currentTime);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.audioCtx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0, this.audioCtx.currentTime + 0.8);

    const nodesToStop = [...this.oscillators];
    this.oscillators = [];
    this.stopTimer = setTimeout(() => {
      nodesToStop.forEach(node => {
        try { node.stop(); node.disconnect(); } catch (e) {}
      });
    }, 850);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }
}

window.ambientSound = new AmbientSoundEngine();
