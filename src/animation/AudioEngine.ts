function storedPreference() {
  try {
    return sessionStorage.getItem("portfolio.sound") !== "off";
  } catch {
    return true;
  }
}
export class AudioEngine {
  private context?: AudioContext;
  private master?: GainNode;
  enabled = storedPreference();
  private last = 0;
  get running() {
    return this.enabled && this.context?.state === "running";
  }
  async activate() {
    if (!this.enabled) return false;
    try {
      if (typeof AudioContext === "undefined") return false;
      this.context ??= new AudioContext();
      if (!this.master) {
        this.master = this.context.createGain();
        this.master.connect(this.context.destination);
      }
      this.master.gain.value = this.enabled ? 1 : 0;
      await this.context.resume();
      return this.running;
    } catch {
      return false;
    }
  }
  async setEnabled(value: boolean) {
    this.enabled = value;
    try {
      sessionStorage.setItem("portfolio.sound", value ? "on" : "off");
    } catch {}
    if (this.master) this.master.gain.value = value ? 1 : 0;
    if (value) await this.activate();
    return this.enabled;
  }
  async toggle() {
    return this.setEnabled(!this.enabled);
  }
  tick(kind: string) {
    if (!this.running || !this.context || !this.master) return;
    const c = this.context,
      now = c.currentTime;
    if (now - this.last < 0.035) return;
    this.last = now;
    const oscillator = c.createOscillator(),
      gain = c.createGain();
    const frequencies: Record<string, number> = {
      TEXT_TYPE: 600,
      GUIDE_CREATE: 950,
      IMAGE_REVEAL: 440,
      DOCK: 660,
      COMPLETE: 784,
      AUTO_TOURING: 220,
      DUPLICATE: 523,
      LINE_DRAW: 350,
    };
    oscillator.type = kind === "TEXT_TYPE" ? "square" : "sine";
    oscillator.frequency.setValueAtTime(frequencies[kind] || 320, now);
    oscillator.frequency.exponentialRampToValueAtTime(
      kind === "COMPLETE" ? 392 : 90,
      now + 0.08,
    );
    gain.gain.setValueAtTime(0.012, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + 0.11);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
  }
  dispose() {
    const c = this.context;
    this.context = undefined;
    this.master = undefined;
    if (c && c.state !== "closed") void c.close().catch(() => {});
  }
}
