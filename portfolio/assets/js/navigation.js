const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-link");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(sec=>{

if(scrollY>=sec.offsetTop-200){

current=sec.id;

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.href.includes(current))

link.classList.add("active");

});

});