import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Custom hook for GSAP scroll reveal animations
 */
export function useScrollReveal() {
  useEffect(() => {
    // Refresh ScrollTrigger on mount
    ScrollTrigger.refresh();

    return () => {
      // Cleanup all ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
}

/**
 * Animate elements on scroll with fade and slide up
 */
export function animateOnScroll(selector: string, options = {}) {
  const defaults = {
    opacity: 0,
    y: 50,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.1,
  };

  const settings = { ...defaults, ...options };

  gsap.fromTo(
    selector,
    {
      opacity: settings.opacity,
      y: settings.y,
    },
    {
      opacity: 1,
      y: 0,
      duration: settings.duration,
      ease: settings.ease,
      stagger: settings.stagger,
      scrollTrigger: {
        trigger: selector,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    }
  );
}

/**
 * Parallax effect for elements
 */
export function useParallax(ref: React.RefObject<HTMLElement>, speed = 0.5) {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    gsap.to(element, {
      yPercent: -50 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [ref, speed]);
}

/**
 * Stagger animation for card grids
 */
export function useStaggerCards(containerRef: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".card-animate");

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 60,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.2)",
        stagger: {
          amount: 0.4,
          from: "start",
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [containerRef]);
}

/**
 * Counter animation for statistics
 */
export function useCountUp(
  ref: React.RefObject<HTMLElement>,
  endValue: number,
  duration = 2
) {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const obj = { value: 0 };

    gsap.to(obj, {
      value: endValue,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        element.textContent = Math.round(obj.value).toString() + "+";
      },
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  }, [ref, endValue, duration]);
}

/**
 * Smooth scroll to element
 */
export function smoothScrollTo(target: string | HTMLElement, offset = 0) {
  gsap.to(window, {
    duration: 1,
    scrollTo: {
      y: target,
      offsetY: offset,
    },
    ease: "power3.inOut",
  });
}

/**
 * Magnetic button effect
 */
export function useMagneticButton(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!ref.current) return;

    const button = ref.current;
    const strength = 20;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / rect.width;
      const deltaY = (e.clientY - centerY) / rect.height;

      gsap.to(button, {
        x: deltaX * strength,
        y: deltaY * strength,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    };

    button.addEventListener("mousemove", handleMouseMove);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mousemove", handleMouseMove);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref]);
}

/**
 * Reveal text with split animation
 */
export function useTextReveal(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const text = element.textContent || "";
    const chars = text.split("");

    element.innerHTML = chars
      .map(
        (char) => `<span class="char">${char === " " ? "&nbsp;" : char}</span>`
      )
      .join("");

    gsap.fromTo(
      element.querySelectorAll(".char"),
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.03,
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [ref]);
}

/**
 * Scale on scroll effect
 */
export function useScaleOnScroll(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      {
        scale: 0.8,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [ref]);
}

/**
 * Horizontal scroll section
 */
export function useHorizontalScroll(
  containerRef: React.RefObject<HTMLElement>,
  itemsRef: React.RefObject<HTMLElement>
) {
  useEffect(() => {
    if (!containerRef.current || !itemsRef.current) return;

    const container = containerRef.current;
    const items = itemsRef.current;

    const scrollWidth = items.scrollWidth - window.innerWidth;

    gsap.to(items, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () => `+=${scrollWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });
  }, [containerRef, itemsRef]);
}

/**
 * Reveal text word by word with a smooth slide and fade
 */
export function useWordReveal(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const text = element.textContent || "";
    const words = text.split(" ");

    element.innerHTML = words
      .map(
        (word) =>
          `<span class="word-wrapper inline-block overflow-hidden"><span class="word inline-block">${word}&nbsp;</span></span>`
      )
      .join("");

    gsap.fromTo(
      element.querySelectorAll(".word"),
      {
        y: "100%",
        opacity: 0,
      },
      {
        y: "0%",
        opacity: 1,
        duration: 0.8,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [ref]);
}
/**
 * Cinematic reveal for hero text (lines)
 */
export function useHeroReveal(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const lines = element.querySelectorAll(".hero-line");

    if (lines.length === 0) return;

    gsap.fromTo(
      lines,
      {
        y: "100%",
        rotate: 3,
        opacity: 0,
        filter: "blur(12px)",
        transformOrigin: "left top",
      },
      {
        y: "0%",
        rotate: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.5,
        ease: "power4.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [ref]);
}

/**
 * Parallax effect for images inside containers
 */
export function useParallaxImages(scopeRef: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!scopeRef.current) return;

    const containers = scopeRef.current.querySelectorAll(
      ".parallax-img-container"
    );

    containers.forEach((container) => {
      const img = container.querySelector("img");
      if (!img) return;

      gsap.fromTo(
        img,
        {
          yPercent: -15,
          scale: 1.15, // Scale up slightly to avoid empty space
        },
        {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }, [scopeRef]);
}
