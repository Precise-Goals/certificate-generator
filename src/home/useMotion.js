import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect } from "react";
import { createScene } from "./scene";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Drives the pinned film, the font specimen and every reveal. `playing` false leaves only scroll position. */
export function useMotion({ root, playing, onSpecimen, onNoWebGL }) {
  useEffect(() => {
    const page = root.current;
    const select = gsap.utils.selector(page);
    let scene;
    try {
      scene = createScene(select(".film-stage")[0]);
      scene.setIdle(playing);
    } catch {
      onNoWebGL();
    }

    let lenis;
    const tick = (seconds) => lenis.raf(seconds * 1000);
    if (playing) {
      lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      const captions = select(".caption");
      const last = captions.length - 1;
      const film = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".film", start: "top top", end: "bottom bottom", scrub: playing ? 0.4 : true,
          onUpdate: ({ progress }) => scene?.setAct(progress * last),
        },
      });
      captions.forEach((caption, i) => {
        if (i) film.fromTo(caption, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.22 }, i - 0.32);
        if (i < last) film.to(caption, { autoAlpha: 0, y: -60, duration: 0.22 }, i + 0.24);
      });
      film.set({}, {}, last); // the timeline ends exactly with the last act

      ScrollTrigger.create({
        trigger: ".specimen", start: "top top", end: "bottom bottom",
        onUpdate: ({ progress }) => onSpecimen(progress),
      });

      gsap.fromTo(".signature-art path", { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: ".creator", start: "top 85%", end: "bottom bottom", scrub: true },
      });

      if (!playing) return;
      gsap.from(".film h1 span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out", delay: 0.15 });
      gsap.from(".intro", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.6 });
      document.fonts.ready.then(() => context.add(() => {
        select("[data-lines]").forEach((heading) => {
          const split = SplitText.create(heading, { type: "lines", mask: "lines" });
          gsap.from(split.lines, {
            yPercent: 110, duration: 1, stagger: 0.1, ease: "power4.out",
            scrollTrigger: { trigger: heading, start: "clamp(top 85%)" },
            onComplete: () => split.revert(),
          });
        });
        ScrollTrigger.refresh();
      }));
      select("[data-reveal]").forEach((element) =>
        gsap.from(element, {
          autoAlpha: 0, y: 36, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "clamp(top 88%)" },
        }));
    }, page);

    return () => {
      context.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      scene?.dispose();
    };
  }, [root, playing, onSpecimen, onNoWebGL]);
}
