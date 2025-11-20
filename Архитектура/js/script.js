const menuBtn = document.querySelector('.menu-btn')
const menu = document.querySelector('.menu-list')

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('active')
})


const swiper = new Swiper('.project-slider', {
          spaceBetween: 20,
  slidesPerView:1,

  loop: true,
  breakpoints: {
   
        640: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
  navigation: {
    nextEl: '.progect-arrow-next',
    prevEl: '.progect-arrow-prev' ,
  },
});