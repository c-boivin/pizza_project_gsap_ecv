// ---------------------------------------------------------------------------
// GSAP animations
// ---------------------------------------------------------------------------

import "./style.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import MouseFollower from "mouse-follower";

import LenisScroll from "./animations/LenisScroll.js";
import Preloader from "./animations/Preloader.js";
import PageTransitions from "./animations/PageTransitions.js";
import TextReveal from "./animations/TextReveal.js";
import HorizontalScroll from "./animations/HorizontalScroll.js";
import GalleryCardsTimeline from "./animations/GalleryCardsTimeline.js";
import PizzaRotation from "./animations/PizzaRotation.js";

gsap.registerPlugin(ScrollTrigger, SplitText);
MouseFollower.registerGSAP(gsap);

class App {
  constructor() {
    this.lenis = null;
    this.preloader = null;
    this.transitions = null;
    this.textReveal = null;
    this.horizontalScroll = null;
    this.galleryCardsTimeline = null;
    this.pizzaRotation = null;
    this.cursor = null;

    this.init();
  }

  init() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    this.lenis = new LenisScroll();

    const hasPreloader = document.querySelector(".preloader");

    if (hasPreloader) {
      this.preloader = new Preloader(() => this.onPreloaderComplete());
    } else {
      this.initializeAnimations();
      this.initializeTransitions();
      this.initCursor();
    }

    this.setupResizeHandler();
    this.setupVisibilityHandler();
  }

  onPreloaderComplete() {
    this.initializeAnimations();
    this.initializeTransitions();
    this.initCursor();
  }

  initCursor() {
    if (this.cursor) return;
    this.cursor = new MouseFollower();
    document.body.classList.add("custom-cursor-active");
  }

  initializeAnimations() {
    this.textReveal = new TextReveal();

    if (document.querySelector('[data-animation="horizontal-scroll"]')) {
      this.horizontalScroll = new HorizontalScroll();
    }

    if (document.querySelector(".cards")) {
      this.galleryCardsTimeline = new GalleryCardsTimeline();
    }

    if (document.querySelector('[data-animation="pizza-rotation"]')) {
      this.pizzaRotation = new PizzaRotation();
    }
  }

  initializeTransitions() {
    this.transitions = new PageTransitions(() => this.onPageChange());
  }

  onPageChange() {
    this.destroyPageAnimations();
    ScrollTrigger.refresh();
    setTimeout(() => {
      this.initializeAnimations();
    }, 100);
  }

  destroyPageAnimations() {
    if (this.textReveal) {
      this.textReveal.destroy();
      this.textReveal = null;
    }

    if (this.horizontalScroll) {
      this.horizontalScroll.destroy();
      this.horizontalScroll = null;
    }

    if (this.galleryCardsTimeline) {
      this.galleryCardsTimeline.destroy();
      this.galleryCardsTimeline = null;
    }

    if (this.pizzaRotation) {
      this.pizzaRotation.destroy();
      this.pizzaRotation = null;
    }
  }

  setupResizeHandler() {
    let resizeTimer;

    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        if (this.horizontalScroll) {
          this.horizontalScroll.refresh();
        }
        if (this.galleryCardsTimeline) {
          this.galleryCardsTimeline.refresh();
        }
      }, 250);
    });
  }

  setupVisibilityHandler() {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (this.pizzaRotation) {
          this.pizzaRotation.pause();
        }
      } else {
        if (this.pizzaRotation) {
          this.pizzaRotation.play();
        }
      }
    });
  }

  destroy() {
    this.destroyPageAnimations();

    if (this.cursor && typeof this.cursor.destroy === "function") {
      this.cursor.destroy();
      this.cursor = null;
      document.body.classList.remove("custom-cursor-active");
    }

    if (this.preloader) {
      this.preloader.destroy();
    }

    if (this.transitions) {
      this.transitions.destroy();
    }

    if (this.lenis) {
      this.lenis.destroy();
    }

    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }
}

const app = new App();
export default app;
