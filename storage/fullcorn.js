$(document).ready(function() {

    // Setting to Switch
    var fullcorn_setting = false;    

    $('body').on("click", '#fullcorn_button', function() {
        // Switch On/Off
        if (fullcorn_setting === false) {

            // Change Font
            $('div, span, input, button, label').css({"font-family": "'Fontdiner Swanky', cursive"});

            // Window corner borders
            $('body').append("<div id='fullcorn_border' style='opacity: 0; position: fixed; z-index: 1000000; top: 0; left: 0; pointer-events: none; width: 100%; height: 100%'><img src='//kaleidoscopexcp.com/media/BORDERS.png' style='width: 100%; height: 100%'/></div>");
            $(window).scroll(function(){ $("#fullcorn_border").css("opacity", 0 + $(window).scrollTop() / 100);});

            // Nav background
            $('.bg-dark').css({"background-image": "url('//bitcorns.com/storage/media/navcorn.jpg')", "background-position": "center", "background-repeat": "no-repeat", "background-size": "cover"});

            // BITCORN nav title (href remains)
            $('.d-lg-inline').html("").append("<img src='//bitcorns.com/storage/media/LOGO2.png' style='height: 80px;'/>");

            // Search bar
            $('input').css({"background-color": "goldenrod", "box-shadow": "0px 0px 25px 5px #fdffa5"});

            // Main content background
            $('.content').css({"background-image": "url('//bitcorns.com/storage/media/CollageBG.jpg')", "background-repeat": "repeat", "background-size": "contain"});

            // Background of content boxes
            $('.card-body').css({"background-image": "url('//bitcorns.com/storage/media/popcorn2.jpg')", "background-position": "center", "background-repeat": "repeat", "background-size": "contain"});

            // Borders of Content boxes
            $('.card').css({"box-shadow": "0px 0px 25px 5px #fdffa5"});

            // Header of content boxes
            $('.card-header').css({"background-image": "url('//bitcorns.com/storage/media/cloudsnav.jpg')", "background-position": "center", "background-repeat": "no-repeat", "background-size": "cover"});

            // Card borders
            $('.mb-3').css({"box-shadow": "0px 0px 25px 5px #fdffa5"});

            // Footer
            $('footer').css({"background-image": "url('//bitcorns.com/storage/media/corn-seedsnav.jpg')", "background-position": "center", "background-repeat": "no-repeat", "background-size": "cover"});

            // All link text
            $('a').css({"color": "black", "font-weight": "bold"});

            // Map image 'bitcorn' stamp overlay
            $('.vue-map-container').append('<div id="fullcorn_stamp" style="overflow: hidden; opacity: 0.4; font-size:0.8em; color: goldenrod; position: absolute; z-index: 1000000; top: 0; left: 0; pointer-events: none; width: 100%; height: 100%;">bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn bitcorn </div>');

            // Setting: ON
            fullcorn_setting = true;

        } else {

            // Change Font
            $('#app').css({"font-family": ""});

            // Change Font
            $('div, span, input, button, label').css({"font-family": ""});

            // Window corner borders
            var borders_element = document.getElementById("fullcorn_border");
            borders_element.parentNode.removeChild(borders_element);

            // Nav background
            $('.bg-dark').css({"background-image": "", "background-position": "", "background-repeat": "", "background-size": ""});

            // BITCORN nav title
            $('.d-lg-inline').html("Bitcorn");

            // Search bar
            $('input').css({"background-color": "", "box-shadow": ""});

            // Main content background
            $('.content').css({"background-image": ""});

            // Background of content boxes
            $('.card-body').css({"background-image": "", "background-position": "", "background-repeat": "", "background-size": ""});

            // Borders of Content boxes
            $('.card').css({"border": "", "box-shadow": ""});

            // Header of content boxes
            $('.card-header').css({"background-image": "", "background-position": "", "background-repeat": "", "background-size": ""});

            // Card borders
            $('.mb-3').css({"box-shadow": ""});

            // Footer
            $('footer').css({"background-image": "", "background-position": "", "background-repeat": "", "background-size": ""});

            // All link text
            $('a').css({"color": "", "font-weight": ""});

            // Map image 'bitcorn' stamp overlay
            var map_element = document.getElementById("fullcorn_stamp");
            map_element.parentNode.removeChild(map_element);

            // Setting: OFF
            fullcorn_setting = false;
        }
    });

});