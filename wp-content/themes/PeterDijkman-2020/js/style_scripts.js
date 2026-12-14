$(window).load(function() {
		// Animate loader off screen
		$(".se-pre-con").fadeOut("300");
	});

//Menu stijl bij scroll
$(document).ready(function () {
    $('#wrapper').fadeIn(500);
    
    
    var menu = $('#menu-wrapper');
    $(window).scroll(function () {
        var y = $(this).scrollTop();
        var z = 250;

        if (y >= z) {
            menu.addClass('menu-wrapper-scroll');
        }
        else{
           menu.removeClass('menu-wrapper-scroll');
        }
    });
    
});

$(window).scroll(function() {
    if ($(this).scrollTop() > 250){  
        $('header').addClass("scroll");
    }
    else{
        $('header').removeClass("scroll");
    }
});

