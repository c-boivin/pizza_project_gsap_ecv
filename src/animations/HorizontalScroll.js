import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ---------------------------------------------------------------------------
// Horizontal scroll + parallax animation
// ---------------------------------------------------------------------------
export default class HorizontalScroll {
  constructor() {
    this.stickySection = null;
    this.slidesContainer = null;
    this.slider = null;
    this.slides = [];
    this.stickyHeight = 0;
    this.totalMove = 0;
    this.slideWidth = 0;
    this.currentVisibleIndex = null;
    this.scrollTrigger = null;
    this.observer = null;
    this.titleAnimations = [];

    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger);

    this.setupElements();

    if (!this.stickySection) return;

    this.setupDimensions();
    this.setupInitialStates();
    this.createIntersectionObserver();
    this.createScrollAnimation();
  }

  setupElements() {
    this.stickySection = document.querySelector(
      '[data-animation="horizontal-scroll"]'
    );

    if (!this.stickySection) return;

    this.slidesContainer = this.stickySection.querySelector(".slides");
    this.slider = this.stickySection.querySelector(".slider");
    this.slides = gsap.utils.toArray(this.stickySection.querySelectorAll(".slide"));
  }

  setupDimensions() {
    if (!this.slider || !this.slidesContainer) return;

    this.stickyHeight = window.innerHeight * (this.slides.length + 1);
    this.totalMove = this.slidesContainer.offsetWidth - this.slider.offsetWidth;
    this.slideWidth = this.slider.offsetWidth;
  }

  setupInitialStates() {
    if (!this.slides.length) return;

    this.slides.forEach((slide) => {
      const title = slide.querySelector(".slide__title span");
      if (title) {
        gsap.set(title, { y: 100, opacity: 0 });
      }
    });
  }

  createIntersectionObserver() {
    if (!this.slider || !this.slides.length) return;

    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        root: this.slider,
        threshold: [0, 0.25, 0.5],
      }
    );

    this.slides.forEach((slide) => this.observer.observe(slide));
  }

  handleIntersection(entries) {
    entries.forEach((entry) => {
      const currentIndex = this.slides.indexOf(entry.target);
      const title = entry.target.querySelector(".slide__title span");

      if (entry.intersectionRatio >= 0.25) {
        this.currentVisibleIndex = currentIndex;

        if (title) {
          gsap.to(title, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            overwrite: true,
          });
        }
      } else if (
        entry.intersectionRatio < 0.25 &&
        this.currentVisibleIndex === currentIndex
      ) {
        if (title) {
          gsap.to(title, {
            y: 100,
            opacity: 0,
            duration: 0.4,
            ease: "power3.out",
            overwrite: true,
          });
        }
      }
    });
  }

  createScrollAnimation() {
    if (!this.stickySection || !this.slidesContainer || !this.slides.length)
      return;

    this.scrollTrigger = ScrollTrigger.create({
      trigger: this.stickySection,
      start: "top top",
      end: `+=${this.stickyHeight}px`,
      scrub: 1,
      pin: true,
      pinSpacing: true,
      onUpdate: (self) => this.handleScrollUpdate(self),
      onLeave: () => {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          setTimeout(() => ScrollTrigger.refresh(), 100);
        });
      },
    });
  }

  handleScrollUpdate(self) {
    const progress = self.progress;
    const mainMove = progress * this.totalMove;

    gsap.set(this.slidesContainer, {
      x: -mainMove,
    });

    const currentSlide = Math.floor(mainMove / this.slideWidth);
    const slideProgress = (mainMove % this.slideWidth) / this.slideWidth;

    this.applyImageParallax(currentSlide, slideProgress);
  }

  applyImageParallax(currentSlide, slideProgress) {
    this.slides.forEach((slide, index) => {
      const image = slide.querySelector(".slide__img img");
      if (!image) return;

      if (index === currentSlide || index === currentSlide + 1) {
        const relativeProgress =
          index === currentSlide ? slideProgress : slideProgress - 1;
        const parallaxAmount = relativeProgress * this.slideWidth * 0.2;

        gsap.set(image, {
          x: parallaxAmount,
          scale: 1.2,
        });
      } else {
        gsap.set(image, {
          x: 0,
          scale: 1.2,
        });
      }
    });
  }

  refresh() {
    this.setupDimensions();
    if (this.scrollTrigger) {
      this.scrollTrigger.refresh();
    }
  }

  destroy() {
    if (this.scrollTrigger) {
      this.scrollTrigger.kill();
    }

    if (this.observer) {
      this.observer.disconnect();
    }

    this.titleAnimations.forEach((animation) => {
      if (animation) animation.kill();
    });
    this.titleAnimations = [];

    if (this.slidesContainer) {
      gsap.set(this.slidesContainer, { clearProps: "all" });
    }

    this.slides.forEach((slide) => {
      const img = slide.querySelector(".slide__img img");
      const title = slide.querySelector(".slide__title span");

      if (img) gsap.set(img, { clearProps: "all" });
      if (title) gsap.set(title, { clearProps: "all" });
    });
  }
}
