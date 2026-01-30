import gsap from "gsap";
import barba from "@barba/core";

// ---------------------------------------------------------------------------
// Page transitions
// ---------------------------------------------------------------------------
export default class PageTransitions {
  constructor(onPageChange) {
    this.transition = document.querySelector(".transition");
    this.blocks = document.querySelectorAll(".transition .block");
    this.onPageChange = onPageChange;

    this.init();
  }

  init() {
    gsap.set(this.blocks, { scale: 1 });
    gsap.set(this.transition, {
      yPercent: -100,
      visibility: "visible"
    });

    this._initBarba();
  }

  _initBarba() {
    barba.init({
      preventRunning: true,
      transitions: [
        {
          name: "tablecloth-transition",
          once: (data) => this._onceAnimation(),
          leave: (data) => this._leaveAnimation(data),
          enter: (data) => this._enterAnimation(data),
        },
      ],
    });
  }

  _onceAnimation() {
    gsap.set(this.transition, { yPercent: 0 });

    return gsap.to(this.transition, {
      yPercent: 100,
      duration: 1.5,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.set(this.transition, { yPercent: -100 });
      },
    });
  }

  _leaveAnimation(data) {
    const current = data.current.container;

    gsap.set(this.transition, { yPercent: -100 });

    return gsap.to(this.transition, {
      yPercent: 0,
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: () => {
        current.remove();
      },
    });
  }

  _enterAnimation(data) {
    window.scrollTo(0, 0);

    if (this.onPageChange) {
      this.onPageChange();
    }

    return gsap.to(this.transition, {
      yPercent: 100,
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.set(this.transition, { yPercent: -100 });
      },
    });
  }

  destroy() {
    barba.destroy();
  }
}
