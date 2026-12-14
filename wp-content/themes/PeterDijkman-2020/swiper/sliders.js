/*Inladen van de slider*/

window.onload = function() {
    
    var wiw = $(window).width()
    if (wiw>1200)  var aantal = 2;
    if (wiw>481 && wiw<=1200) var aantal = 1;
    if (wiw<=481) var aantal = 1;
    
    var mySwiper = new Swiper('.swiper-container', {
        speed: 750,
        mode: 'horizontal',
        autoplay: false,
        loop: false,
        keyboardControl: true,
        nextButton: '#volgende',
        prevButton: '#vorige',
        grabCursor:true,
        centeredSlides: true,
        slidesPerView: aantal,
        spaceBetween: 0
    });
    $(window).resize(function(){
        var ww = $(window).width()
        if (ww>1200) mySwiper.params.slidesPerView = 2;
        if (ww>481 && ww<=1200) mySwiper.params.slidesPerView = 1;
        if (ww<=481) mySwiper.params.slidesPerView = 1;
        mySwiper.reInit()
    })
    $(window).trigger('resize')  
};


	