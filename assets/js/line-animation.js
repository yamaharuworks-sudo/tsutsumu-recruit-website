document.addEventListener("DOMContentLoaded", () => {
  // PCだけ
    const mq = window.matchMedia("(min-width: 641px)");
    if (!mq.matches) return;

    const targets = document.querySelectorAll(".line");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-animated");
                // 一度だけでOKなら監視解除（繰り返し再生したいならこの2行消す）
                observer.unobserve(entry.target);
            }
            });
        },
        {
            root: null,
            threshold: 0.4, // 40%見えたら発火
        }
    );

    targets.forEach((el) => observer.observe(el));
});