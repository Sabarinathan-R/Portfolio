let activeLenis = null;

export const setLenisInstance = (instance) => {
  activeLenis = instance;
};

export const scrollToElement = (target, { block = "start", offset = 0 } = {}) => {
  const el = typeof target === "string" ? document.getElementById(target) : target;
  if (!el) return;

  if (activeLenis) {
    let targetOffset = offset;
    if (block === "center") {
      targetOffset = -(window.innerHeight - el.offsetHeight) / 2;
    }
    activeLenis.scrollTo(el, { offset: targetOffset, duration: 0.9 });
    return;
  }

  el.scrollIntoView({ behavior: "smooth", block });
};

export const scrollToTop = () => {
  if (activeLenis) {
    activeLenis.scrollTo(0, { duration: 0.9 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
};
