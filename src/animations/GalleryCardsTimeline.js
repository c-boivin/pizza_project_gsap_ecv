import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ---------------------------------------------------------------------------
// Gallery cards animation
// ---------------------------------------------------------------------------
export default class GalleryCardsTimeline {
  constructor() {
    this.timeline = null;
    this.scrollTrigger = null;
    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger);

    const cardsContainer = document.querySelector(".cards");
    if (!cardsContainer) return;

    gsap.set(".card1", { yPercent: 0, opacity: 1, scale: 1 });
    gsap.set([".card2", ".card3", ".card4"], { yPercent: 0, opacity: 1 });

    const headerOffset = 100;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".cards",
        pin: true,
        pinSpacing: true,
        markers: false,
        start: `top ${headerOffset}px`,
        end: "+=2000",
        scrub: 1,
      },
    });

    this.timeline = tl;
    this.scrollTrigger = tl.scrollTrigger;

    const setActiveNav = () => {};

    tl.addLabel("card1");
    tl.to(".card1", { yPercent: 0, opacity: 1 });

    tl.from(".card2", { yPercent: 75, opacity: 0 });
    tl.addLabel("card2");
    tl.add(() => setActiveNav(tl.scrollTrigger.direction > 0 ? 1 : 0), "-=0.15");
    tl.to(".card1", { scale: 0.925, yPercent: -0.75, opacity: 1 }, "-=0.3");
    tl.to(".card2", { yPercent: 0, opacity: 1 });

    tl.from(".card3", { yPercent: 75, opacity: 0 });
    tl.addLabel("card3");
    tl.add(() => setActiveNav(tl.scrollTrigger.direction > 0 ? 2 : 1), "-=0.15");
    tl.to(".card2", { scale: 0.95, yPercent: -0.5, opacity: 1 }, "-=0.3");
    tl.to(".card3", { yPercent: 0, opacity: 1 });

    tl.from(".card4", { yPercent: 75, opacity: 0 });
    tl.addLabel("card4");
    tl.add(() => setActiveNav(tl.scrollTrigger.direction > 0 ? 3 : 2), "-=0.15");
    tl.to(".card3", { scale: 0.98, yPercent: -0.4, opacity: 1 }, "-=0.3");
    tl.to(".card4", { yPercent: 0, opacity: 1 });

    tl.to(".card1", { scale: 0.925, yPercent: -1.5, opacity: 0.9 }, "-=0.3");
    tl.to(".card2", { scale: 0.95, yPercent: -1.125, opacity: 0.9 }, "-=0.3");
    tl.to(".card3", { scale: 0.98, yPercent: -0.85, opacity: 0.9 }, "-=0.3");
  }

  labelToScroll(label) {
    if (!this.timeline?.scrollTrigger) return 0;
    const st = this.timeline.scrollTrigger;
    const progress = this.timeline.labels[label] / this.timeline.duration();
    return st.start + (st.end - st.start) * progress;
  }

  refresh() {
    ScrollTrigger.refresh();
  }

  destroy() {
    if (this.scrollTrigger) {
      this.scrollTrigger.kill();
      this.scrollTrigger = null;
    }
    this.timeline = null;
  }
}
