import gsap from "gsap";

// ---------------------------------------------------------------------------
// Preloader pizza animation
// ---------------------------------------------------------------------------
export default class Preloader {
  constructor(onComplete) {
    this.preloader = document.querySelector(".preloader");
    this.pizza = document.querySelector(".preloader__pizza");
    this.layers = {
      dough: document.querySelector(".preloader__layer--dough"),
      sauce: document.querySelector(".preloader__layer--sauce"),
      cheese: document.querySelector(".preloader__layer--cheese"),
      mozzarella: document.querySelectorAll(".preloader__layer--mozzarella"),
      onions: document.querySelectorAll(".preloader__layer--onion"),
      salami: document.querySelectorAll(".preloader__layer--salami"),
      basil: document.querySelectorAll(".preloader__layer--basil"),
      olive: document.querySelector(".preloader__layer--olive"),
    };
    this.logo = document.querySelector(".preloader__logo");
    this.logoLines = this.logo
      ? this.logo.querySelectorAll("span > span")
      : [];
    this.onComplete = onComplete;

    this.init();
  }

  init() {
    if (!this.preloader) return;

    this._setupInitialState();
    this._animate();
  }

  _setupInitialState() {
    gsap.set([this.layers.dough, this.layers.sauce, this.layers.cheese], {
      scale: 0,
      opacity: 0,
    });

    gsap.set(this.layers.mozzarella, { scale: 0, opacity: 0 });
    gsap.set(this.layers.onions, { scale: 0, opacity: 0 });
    gsap.set(this.layers.salami, { scale: 0, opacity: 0 });
    gsap.set(this.layers.basil, { scale: 0, opacity: 0 });
    if (this.layers.olive) {
      gsap.set(this.layers.olive, { scale: 0, opacity: 0 });
    }

    gsap.set(this.logo, {
      opacity: 1,
      scale: 1,
    });
    if (this.logoLines.length) {
      gsap.set(this.logoLines, { yPercent: 100 });
    }
  }

  _animate() {
    const tl = gsap.timeline({
      onComplete: () => this._hidePreloader(),
    });

    tl.to(this.layers.dough, {
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: "back.out(1.2)",
    });

    tl.to(
      this.layers.sauce,
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "back.out(1.2)",
      },
      "-=0.3"
    );

    tl.to(
      this.layers.cheese,
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "back.out(1.2)",
      },
      "-=0.3"
    );

    tl.to(
      this.layers.onions,
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: "back.out(1.4)",
        stagger: 0.12,
      },
      "-=0.2"
    );

    tl.to(
      this.layers.mozzarella,
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: "back.out(1.5)",
        stagger: 0.1,
      },
      "-=0.2"
    );

    tl.to(
      this.layers.salami,
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: "back.out(1.8)",
        stagger: 0.1,
      },
      "-=0.2"
    );

    tl.to(
      this.layers.basil,
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: "back.out(1.6)",
        stagger: 0.12,
      },
      "-=0.2"
    );

    if (this.layers.olive) {
      tl.to(
        this.layers.olive,
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(2)",
        },
        "-=0.2"
      );
    }

    tl.to({}, { duration: 0.8 });

    if (this.logoLines.length) {
      tl.to(this.logoLines, {
        yPercent: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.1,
      });
    }

    tl.to({}, { duration: 0.8 });

    return tl;
  }

  _hidePreloader() {
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.classList.remove("preloader-active");
        if (this.preloader) {
          this.preloader.style.display = "none";
        }
        if (this.onComplete) {
          this.onComplete();
        }
      },
    });

    tl.to(this.preloader, {
      opacity: 0,
      duration: 1.2,
      ease: "power2.inOut",
    });

    return tl;
  }
}
