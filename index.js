new Swiper(".swiper", {
  
        slidesPerView: 5,
       
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      breakpoints: {
        0: { slidesPerView: 1 },
        520: { slidesPerView: 2 },
        950: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      },
    });

  