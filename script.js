/*=========================================================
  Student Portfolio Website
  File: js/script.js
==========================================================*/

/*========================
  MOBILE MENU
=========================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (menuBtn.innerHTML.includes("bars")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

/* Close menu when clicking a link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


/*========================
  STICKY NAVBAR
=========================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#ffffff";
        header.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.12)";

    } else {

        header.style.background = "#ffffff";
        header.style.boxShadow =
            "0 3px 10px rgba(0,0,0,.08)";
    }

});


/*========================
  ACTIVE NAVIGATION
=========================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*========================
  SCROLL REVEAL
=========================*/

const revealElements = document.querySelectorAll(
    ".home-content, .home-image, .about-container, .education .card, .skill, .project-card, .contact form"
);

function revealOnScroll() {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < trigger) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform = "translateY(50px)";

    el.style.transition = ".8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/*========================
  SMOOTH SCROLL
=========================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*========================
  BACK TO TOP BUTTON
=========================*/

const topBtn = document.createElement("a");

topBtn.href = "#home";

topBtn.className = "top-btn";

topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.style.display = "none";


/*========================
  SKILL BAR ANIMATION
=========================*/

const skillBars = document.querySelectorAll(".progress div");

function animateSkills() {

    skillBars.forEach(bar => {

        const value = bar.textContent;

        bar.style.width = value;

    });

}

window.addEventListener("load", animateSkills);


/*========================
  CONTACT FORM
=========================*/

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name =
        form.querySelector('input[type="text"]').value;

    const email =
        form.querySelector('input[type="email"]').value;

    const message =
        form.querySelector("textarea").value;

    if(name === "" || email === "" || message === ""){

        alert("Please fill in all fields.");

        return;

    }

    alert("Thank you! Your message has been sent.");

    form.reset();

});


/*========================
  TYPING EFFECT
=========================*/

const title = document.querySelector(".home-content h2");

const words = [

    "Grade 12 Student",

    "Web Developer",

    "Programmer",

    "Future Software Engineer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!deleting){

        title.textContent =
            currentWord.substring(0,charIndex++);

        if(charIndex > currentWord.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }else{

        title.textContent =
            currentWord.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,
        deleting ? 60 : 120);

}

typeEffect();


/*========================
  CONSOLE MESSAGE
=========================*/

console.log(
"Student Portfolio Loaded Successfully!"
);
const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkModeBtn.innerHTML = "☀️ Light Mode";
    }
    else{
        darkModeBtn.innerHTML = "🌙 Dark Mode";
    }
});