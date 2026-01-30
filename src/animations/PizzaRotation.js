import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ---------------------------------------------------------------------------
// Pizza rotation
// ---------------------------------------------------------------------------
export default class PizzaRotation {
  constructor() {
    this.containers = [];
    this.animations = [];
    this.scrollTriggers = [];

    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger);

    this.setupElements();

    if (!this.containers.length) return;

    this.createAnimations();
  }

  setupElements() {
    this.containers = gsap.utils.toArray(
      '[data-animation="pizza-rotation"]'
    );
  }

  createAnimations() {
    this.containers.forEach((container) => {
      const image = container.querySelector(".pizza-rotating__image");
      if (!image) return;

      const rotationAnim = gsap.to(image, {
        rotation: 360,
        duration: 20,
        ease: "none",
        repeat: -1,
      });
      this.animations.push(rotationAnim);

      const resetSpeed = () => {
        gsap.to(rotationAnim, { timeScale: 1, duration: 0.5 });
      };

      const trigger = ScrollTrigger.create({
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity() / 1000);
          rotationAnim.timeScale(1 + Math.min(velocity, 5));
        },
        onLeave: resetSpeed,
        onEnterBack: resetSpeed,
      });
      this.scrollTriggers.push(trigger);
    });
  }

  pause() {
    this.animations.forEach((anim) => anim.pause());
  }

  play() {
    this.animations.forEach((anim) => anim.play());
  }

  destroy() {
    this.animations.forEach((anim) => anim.kill());
    this.animations = [];

    this.scrollTriggers.forEach((trigger) => trigger.kill());
    this.scrollTriggers = [];

    this.containers.forEach((container) => {
      const image = container.querySelector(".pizza-rotating__image");
      if (image) {
        gsap.set(image, { clearProps: "all" });
      }
    });
  }
}
