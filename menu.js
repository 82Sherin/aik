console.log("JavaScript loaded!");
console.log("Hamburger:", document.querySelector(".hamburger"));
console.log("Nav Menu:", document.querySelector(".nav-menu"));


const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const dropdown = document.querySelector(".dropdown");

// As soon as you click on the hamburger we want to activate the class that is going to turn this to an x.
// And also a class that is going to show you the menu
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Handle dropdown clicks
document.querySelectorAll(".nav-link").forEach(n => {
    n.addEventListener("click", (e) => {
        // If it's the dropdown link on mobile, toggle the dropdown
        if (window.innerWidth <= 768 && n.parentElement.classList.contains('dropdown')) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        } else if (!n.parentElement.classList.contains('dropdown')) {
            // When we click on a regular nav link, close the menu
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }
    })
});

// Close menu when clicking on a dropdown link
document.querySelectorAll(".dropdown-link").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        dropdown.classList.remove("active");
    });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        if (dropdown) {
            dropdown.classList.remove("active");
        }
    }
});

// Img slider
const slides = document.querySelectorAll(".img-slides img");
let slideIndex = 0;
let intervalId = null;

//InitializeSlider();
document.addEventListener("DOMContentLoaded", initializeSlider);

//Show the first img when we call this function
function initializeSlider() {
    if (slides.length > 0) {
        slides[slideIndex].classList.add("displaySlide");
        intervalId = setInterval(nextSlide, 3000);

    }
}
// Show img index for the next img we will go to
function showSlide(index) {
    // the img will go around
    if (index >= slides.length) {
        slideIndex = 0;

    }
    else if (index < 0) {
        slideIndex = slide.length - 1;

    }

    slides.forEach(slide => {
        slide.classList.remove("displaySlide") // we remove the previous img so it´s no longer blocked
    });
    slides[slideIndex].classList.add("displaySlide"); // so the displayed is blocked

}
function prevSlide() {
    clearInterval(intervalId); //if the user press previous btn the interval stops.
    slideIndex--;
    showSlide(slideIndex);

}
function nextSlide() {
    slideIndex++; // ++ = 1
    showSlide(slideIndex);

}


