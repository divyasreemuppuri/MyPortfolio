// ===============================
// Sticky Navbar
// ===============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});

// ===============================
// Mobile Menu
// ===============================

const menu = document.querySelector(".nav-menu");
const toggle = document.querySelector(".menu-toggle");

toggle.addEventListener("click", () => {

    menu.classList.toggle("active");

});

AOS.init({

    duration:1000,

    once:true,

    offset:100

});