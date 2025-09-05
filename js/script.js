$(document).ready(function () {
    // Initialize AOS
    AOS.init();

    // Load rooms dynamically
    $.getJSON("rooms.json", function (data) {
        if ($("#roomsContainer").length) {
            data.forEach((room) => {
                $("#roomsContainer").append(`
                    <div class="room-card" data-aos="fade-up">
                        <img src="${room.image}" alt="${room.name}">
                        <h3>${room.name}</h3>
                        <p>${room.features.join(", ")}</p>
                        <span>${room.price}</span>
                    </div>
                `);
            });
        }

        if ($("#roomSelect").length) {
            data.forEach((room) => {
                $("#roomSelect").append(
                    `<option value="${room.name}">${room.name} - ${room.price}</option>`
                );
            });
        }
    });

    // Datepicker
    if ($.ui) { // check if jQuery UI is loaded
        $("#checkin, #checkout").datepicker({ minDate: 0 });
    }

    // Booking form submit
    $("#bookingForm").submit(function (e) {
        e.preventDefault();
        alert("Booking successful!");
        $(this).trigger("reset");
    });

    // Go to Top Button
    const goTopBtn = $("#goTopBtn");

    $(window).on("scroll", function () {
        let scrollPos = $(this).scrollTop();

        // Show / hide top button
        if (scrollPos > 200) {
            goTopBtn.fadeIn();
        } else {
            goTopBtn.fadeOut();
        }

        // Navbar background effect
        if (scrollPos > 10) {
            $(".navbar").css({
                background: "rgba(54,35,35,0.9)",
                transition: "0.3s",
            });
        } else {
            $(".navbar").css({
                background: "transparent",
                transition: "0.3s",
            });
        }
    });

    // Smooth scroll to top
    goTopBtn.on("click", function () {
        $("html, body").animate({ scrollTop: 0 },100);
    });
});
