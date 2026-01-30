import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// ---------------------------------------------------------------------------
// Text reveal
// ---------------------------------------------------------------------------
export default class TextReveal {
  constructor() {
    this.animations = [];
    this.splitTexts = [];

    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    this._setupTextReveals();
    this._setupFadeUpAnimations();
    this._setupCardReveals();
  }

  _setupTextReveals() {
    const textElements = document.querySelectorAll(
      '[data-animation="text-reveal"]'
    );

    textElements.forEach((element) => {
      const innerSpans = element.querySelectorAll("span > span");

      if (innerSpans.length > 0) {
        gsap.set(innerSpans, { yPercent: 100 });

        const animation = ScrollTrigger.create({
          trigger: element,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(innerSpans, {
              yPercent: 0,
              duration: 1.2,
              ease: "power4.out",
              stagger: 0.1,
            });
          },
        });

        this.animations.push(animation);
      } else {
        const split = new SplitText(element, {
          type: "lines,words",
          linesClass: "line",
          wordsClass: "word",
        });

        this.splitTexts.push(split);

        split.lines.forEach((line) => {
          const wrapper = document.createElement("div");
          wrapper.className = "text-reveal__line";
          line.parentNode.insertBefore(wrapper, line);
          wrapper.appendChild(line);
        });

        gsap.set(split.lines, { yPercent: 100 });

        const animation = ScrollTrigger.create({
          trigger: element,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(split.lines, {
              yPercent: 0,
              duration: 1,
              ease: "power4.out",
              stagger: 0.1,
            });
          },
        });

        this.animations.push(animation);
      }
    });
  }

  _setupFadeUpAnimations() {
    const fadeElements = document.querySelectorAll('[data-animation="fade-up"]');

    fadeElements.forEach((element) => {
      gsap.set(element, { opacity: 0, y: 40 });

      const animation = ScrollTrigger.create({
        trigger: element,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          });
        },
      });

      this.animations.push(animation);
    });
  }

  _setupCardReveals() {
    const cards = document.querySelectorAll('[data-animation="card-reveal"]');

    cards.forEach((card, index) => {
      gsap.set(card, { opacity: 0, y: 60 });

      const animation = ScrollTrigger.create({
        trigger: card,
        start: "top 90%",
        once: true,
        onEnter: () => {
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
          });
        },
      });

      this.animations.push(animation);
    });
  }

  refresh() {
    ScrollTrigger.refresh();
  }

  destroy() {
    this.animations.forEach((animation) => {
      if (animation) animation.kill();
    });
    this.animations = [];

    this.splitTexts.forEach((split) => {
      if (split) split.revert();
    });
    this.splitTexts = [];
  }
}
