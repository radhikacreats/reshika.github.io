/* =========================================
   RESHIKAA PHONES
   JAVASCRIPT
========================================= */


/* =========================================
   MOBILE MENU
========================================= */

function toggleMenu() {

    const navLinks =
        document.getElementById("navLinks");

    if (navLinks) {

        navLinks.classList.toggle("show");

    }

}


/* =========================================
   SEARCH PHONES
========================================= */

function searchPhones() {

    const searchInput =
        document.getElementById("phoneSearch");

    if (!searchInput) {
        return;
    }


    const searchValue =
        searchInput.value.toLowerCase();


    const phones =
        document.querySelectorAll(".phone-card");


    let visiblePhones = 0;


    phones.forEach(function(phone) {

        const phoneName =
            phone
                .getAttribute("data-name")
                .toLowerCase();


        if (phoneName.includes(searchValue)) {

            phone.style.display = "block";

            visiblePhones++;

        } else {

            phone.style.display = "none";

        }

    });


    updateNoPhonesMessage(visiblePhones);

}


/* =========================================
   PRICE FILTER
========================================= */

function filterPhones() {

    const priceFilter =
        document.getElementById("priceFilter");


    if (!priceFilter) {
        return;
    }


    const selectedPrice =
        priceFilter.value;


    const searchInput =
        document.getElementById("phoneSearch");


    const searchValue =
        searchInput
            ? searchInput.value.toLowerCase()
            : "";


    const phones =
        document.querySelectorAll(".phone-card");


    let visiblePhones = 0;


    phones.forEach(function(phone) {

        const phoneName =
            phone
                .getAttribute("data-name")
                .toLowerCase();


        const phonePrice =
            Number(
                phone.getAttribute("data-price")
            );


        const matchesSearch =
            phoneName.includes(searchValue);


        const matchesPrice =
            selectedPrice === "all" ||
            phonePrice <= Number(selectedPrice);


        if (
            matchesSearch &&
            matchesPrice
        ) {

            phone.style.display = "block";

            visiblePhones++;

        } else {

            phone.style.display = "none";

        }

    });


    updateNoPhonesMessage(visiblePhones);

}


/* =========================================
   NO PHONES MESSAGE
========================================= */

function updateNoPhonesMessage(count) {

    const message =
        document.getElementById("noPhones");


    if (!message) {
        return;
    }


    if (count === 0) {

        message.style.display = "block";

    } else {

        message.style.display = "none";

    }

}


/* =========================================
   PHONE DETAILS
========================================= */

function showPhoneMessage(phoneName) {

    const phoneNumber =
        "7665578359";


    const message =
        "You selected " +
        phoneName +
        ". Please call Reshikaa Phones at " +
        phoneNumber +
        " for price, availability and more details.";


    alert(message);

}


/* =========================================
   CONTACT FORM
========================================= */

function submitForm(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value;


    const phone =
        document.getElementById("phone").value;


    const message =
        document.getElementById("message").value;


    const formMessage =
        document.getElementById("formMessage");


    if (
        !name ||
        !phone ||
        !message
    ) {

        formMessage.textContent =
            "Please fill all required fields.";

        formMessage.style.color =
            "#e63946";

        return;

    }


    formMessage.textContent =
        "Thank you, " +
        name +
        "! Your enquiry has been received. Reshikaa Phones will contact you soon.";


    formMessage.style.color =
        "green";


    document
        .getElementById("contactForm")
        .reset();

}


/* =========================================
   CLOSE MOBILE MENU
========================================= */

document.addEventListener(
    "click",
    function(event) {

        const nav =
            document.getElementById("navLinks");


        const menuButton =
            document.querySelector(".menu-btn");


        if (!nav || !menuButton) {
            return;
        }


        if (
            nav.classList.contains("show") &&
            !nav.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {

            nav.classList.remove("show");

        }

    }
);
