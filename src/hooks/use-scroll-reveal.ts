import { useEffect } from "react";

/**
 * Splits every section heading into words and reveals them
 * one after another as the heading scrolls into view.
 */
export function useScrollReveal(selector = "main h2") {
  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>(selector)
    ).filter((el) => !el.dataset.revealReady);

    const splitNode = (node: Node, counter: { i: number }) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent ?? "";
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach((chunk) => {
          if (!chunk.trim()) {
            frag.appendChild(document.createTextNode(chunk));
            return;
          }
          const span = document.createElement("span");
          span.className = "reveal-word";
          span.style.transitionDelay = `${counter.i++ * 70}ms`;
          span.textContent = chunk;
          frag.appendChild(span);
        });
        node.parentNode?.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach((child) => splitNode(child, counter));
      }
    };

    headings.forEach((heading) => {
      heading.dataset.revealReady = "true";
      const counter = { i: 0 };
      Array.from(heading.childNodes).forEach((child) => splitNode(child, counter));
      heading.classList.add("reveal-heading");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [selector]);
}
