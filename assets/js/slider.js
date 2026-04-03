// assets/js/slider.js
(() => {
    const BREAKPOINT = 640;
    const selector = '.members-swiper';
    let swiper = null;

    const init = () => {
        swiper = new Swiper(selector, {
        
        loop: true,
        speed: 400,


        slidesPerView: 1,
        spaceBetween: 16,
        centeredSlides: true,

      // ドット
        pagination: {
            el: '.members .swiper-pagination',
            clickable: true,
        },
        navigation: {
          nextEl: '.members-swiper .swiper-button-next',
          prevEl: '.members-swiper .swiper-button-prev',
        },

      // 自動再生
        // autoplay: {
        //     delay: 3500,
        //     disableOnInteraction: true,
        // },

      // アクセシビリティ
        a11y: {
            enabled: true,
        },
        });
    };

    const destroy = () => {
    if (!swiper) return;
    swiper.destroy(true, true); 
    swiper = null;
    };

    const check = () => {
    const isSP = window.matchMedia(`(max-width:${BREAKPOINT}px)`).matches;
    if (isSP && !swiper) init();
    if (!isSP && swiper) destroy();
    };

    // 初回 & リサイズ
    window.addEventListener('load', check);
    window.addEventListener('resize', check);
})();
