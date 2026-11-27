import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollMotion({ paused = false }) {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      paused ||
      preference.matches ||
      !("IntersectionObserver" in window) ||
      !("animate" in Element.prototype)
    )
      return;
    const animations = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          entry.target.dataset.motionEntered = "true";
          animations.get(entry.target)?.play();
        });
      },
      { threshold: 0 },
    );
    document
      .querySelectorAll(
        ".about-statement, .about-dossier > *, .experience-plate, .featured-plate, .archive-row, .skill-panel, .education-card, .contact-layout > div, .gallery-section, .metric-cell",
      )
      .forEach((element) => {
        if (element.dataset.motionEntered) return;
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight && bounds.bottom > 0) {
          element.dataset.motionEntered = "true";
          return;
        }
        const animation = element.animate(
          [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 420,
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
            fill: "both",
          },
        );
        animation.pause();
        animation.currentTime = 0;
        animations.set(element, animation);
        animation.onfinish = () => {
          animation.cancel();
          animations.delete(element);
        };
        observer.observe(element);
      });
    const stop = () => {
      if (preference.matches) {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
        animations.clear();
      }
    };
    preference.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", stop);
    };
  }, [pathname, paused]);
  return null;
}
