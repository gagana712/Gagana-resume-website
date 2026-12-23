
// JavaScript: Welcome message on Home page

document.addEventListener("DOMContentLoaded", function() {

    console.log("Welcome to Gagana's Personal Website!");

    // Display current year in footer
    document.querySelectorAll("footer p").forEach(function(item) {
        item.innerHTML = item.innerHTML.replace(
            "2026",
            new Date().getFullYear()
        );
    });

});

// jQuery: Navigation hover effect

$(document).ready(function() {

    $("nav a").hover(
        function() {
            $(this).css("color", "#dcebdc");
        },

        function() {
            if (!$(this).hasClass("active")) {
                $(this).css("color", "white");
            }
        }
    );

    // Card hover effect

    $(".card").hover(
        function() {
            $(this).css("background-color", "#f8fbf7");
        },

        function() {
            $(this).css("background-color", "white");
        }
    );

});
