import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function useLiveExperience(
  viewport: React.RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const root = viewport.current;
    if (!root || !enabled) return;
    const abort = new AbortController();
    let nav: gsap.core.Tween | undefined;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let ctx: gsap.Context | undefined;
    function animate() {
      ctx?.revert();
      root!
        .querySelectorAll(".is-active")
        .forEach((e) => e.classList.remove("is-active"));
      if (reduced.matches) return;
      ctx = gsap.context(() => {
        root!.querySelectorAll<HTMLElement>(".year-group").forEach((group) => {
          const year = group.querySelector(".timeline-year .display");
          if (!year) return;
          gsap.fromTo(year, { y: 35, opacity: 0.35, scale: 0.92 }, {
            y: 0, opacity: 1, scale: 1, ease: "none",
            scrollTrigger: { scroller: root, trigger: group, start: "top 85%", end: "top 30%", scrub: 0.5 },
          });
        });
        root!.querySelectorAll<HTMLElement>(".earlier-item,.service,.education-card").forEach((card, index) => {
          gsap.fromTo(card, { y: 35 + (index % 3) * 8, opacity: 0.35 }, {
            y: 0, opacity: 1, ease: "power1.out",
            scrollTrigger: { scroller: root, trigger: card, start: "top 95%", end: "top 65%", scrub: 0.45 },
          });
        });
        gsap.fromTo("#additional h2", { x: -24 }, {
          x: 0, ease: "none",
          scrollTrigger: { scroller: root, trigger: "#additional h2", start: "top 95%", end: "top 55%", scrub: 0.4 },
        });
        root!
          .querySelectorAll<HTMLElement>("[data-live-timeline]")
          .forEach((timeline) => {
            timeline
              .querySelectorAll<HTMLElement>(".timeline-spine")
              .forEach((line) => {
                gsap.fromTo(
                  line,
                  { scaleY: 0 },
                  {
                    scaleY: 1,
                    ease: "none",
                    scrollTrigger: {
                      scroller: root,
                      trigger: line,
                      start: "top 65%",
                      end: "bottom 40%",
                      scrub: 0.3,
                    },
                  },
                );
              });
            timeline
              .querySelectorAll<HTMLElement>(
                "[data-timeline-entry],.year-group",
              )
              .forEach((entry) => {
                ScrollTrigger.create({
                  scroller: root,
                  trigger: entry,
                  start: "top 65%",
                  end: "bottom 35%",
                  toggleClass: "is-active",
                });
                const title = entry.matches("[data-timeline-entry]") ? entry.querySelector("h3") : null;
                if (title)
                  gsap.fromTo(
                    title,
                    { x: 18, opacity: 0.6 },
                    {
                      x: 0,
                      opacity: 1,
                      ease: "none",
                      scrollTrigger: {
                        scroller: root,
                        trigger: entry,
                        start: "top 90%",
                        end: "top 45%",
                        scrub: 0.4,
                      },
                    },
                  );
              });
          });
        root!
          .querySelectorAll("section h2")
          .forEach((title) =>
            gsap.fromTo(
              title,
              { opacity: 0.65 },
              {
                opacity: 1,
                scrollTrigger: {
                  scroller: root,
                  trigger: title,
                  start: "top 90%",
                  end: "top 55%",
                  scrub: 0.3,
                },
              },
            ),
          );
        gsap.to(".hero-portrait img", {
          y: -18,
          ease: "none",
          scrollTrigger: {
            scroller: root,
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      }, root!);
      ScrollTrigger.refresh();
    }
    const navigate = (hash: string, update: boolean) => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target || !root.contains(target)) return;
      nav?.kill();
      const header = root.querySelector<HTMLElement>("header");
      const offset =
        header && getComputedStyle(header).position === "sticky"
          ? header.offsetHeight
          : 0;
      const top =
        target.getBoundingClientRect().top -
        root.getBoundingClientRect().top +
        root.scrollTop -
        offset;
      const focus = () => {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      };
      if (update && location.hash !== hash) history.pushState(null, "", hash);
      if (reduced.matches) {
        root.scrollTop = top;
        focus();
      } else
        nav = gsap.to(root, {
          scrollTop: top,
          duration: Math.min(1.5, 0.5 + Math.abs(root.scrollTop - top) / 5000),
          ease: "power2.inOut",
          onComplete: focus,
        });
    };
    root.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element).closest<HTMLAnchorElement>(
          'a[href^="#"]',
        );
        if (a?.hash) {
          e.preventDefault();
          navigate(a.hash, true);
        }
      },
      { signal: abort.signal },
    );
    for (const type of ["wheel", "touchstart"])
      root.addEventListener(type, () => nav?.kill(), {
        passive: true,
        signal: abort.signal,
      });
    window.addEventListener(
      "popstate",
      () => navigate(location.hash || "#home", false),
      { signal: abort.signal },
    );
    window.addEventListener(
      "hashchange",
      () => navigate(location.hash || "#home", false),
      { signal: abort.signal },
    );
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(root);
    const content=root.querySelector(".portfolio");if(content)observer.observe(content);
    reduced.addEventListener("change", animate);
    animate();
    return () => {
      nav?.kill();
      ctx?.revert();
      abort.abort();
      observer.disconnect();
      reduced.removeEventListener("change", animate);
      root
        .querySelectorAll(".is-active")
        .forEach((e) => e.classList.remove("is-active"));
    };
  }, [viewport, enabled]);
}
