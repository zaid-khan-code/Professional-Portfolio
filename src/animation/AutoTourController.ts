import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export class AutoTourController {
  private tween?: gsap.core.Tween;
  constructor(readonly viewport: HTMLElement) {}
  moveTo(top: number, speed: number) {
    this.tween?.kill();
    const dest = Math.min(
      Math.max(0, top),
      this.viewport.scrollHeight - this.viewport.clientHeight,
    );
    return new Promise<void>((resolve) => {
      this.tween = gsap.to(this.viewport, {
        scrollTop: dest,
        duration: Math.min(
          1.4,
          0.45 + Math.abs(this.viewport.scrollTop - dest) / 1100,
        ),
        ease: "power2.inOut",
        onComplete: resolve,
        onInterrupt: resolve,
      });
      this.tween.timeScale(speed);
    });
  }
  speed(value: number) {
    this.tween?.timeScale(value);
  }
  stop() {
    this.tween?.kill();
  }
}
