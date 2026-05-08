// LOADER
window.addEventListener("load",()=>{

  const loader = document.querySelector(".loader");

  setTimeout(()=>{

    loader.style.opacity="0";
    loader.style.visibility="hidden";

  },1500);

});

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click",()=>{

  navLinks.classList.toggle("active");

});

// TYPING EFFECT
const typing = document.getElementById("typing");

const words = [

  "Software Developer",
  "Cybersecurity Enthusiast",
  "Competitive Programmer",
  "Web Developer",
  "Problem Solver"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

  let currentWord = words[wordIndex];

  if(isDeleting){

    typing.textContent =
    currentWord.substring(0,charIndex--);

  }else{

    typing.textContent =
    currentWord.substring(0,charIndex++);

  }

  let speed = isDeleting ? 60 : 120;

  if(!isDeleting && charIndex === currentWord.length){

    speed = 1500;
    isDeleting = true;

  }

  if(isDeleting && charIndex === 0){

    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;

  }

  setTimeout(typeEffect,speed);

}

typeEffect();

// NAVBAR BACKGROUND
const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{

  if(window.scrollY > 50){

    navbar.style.background = "#050816dd";

  }else{

    navbar.style.background = "transparent";

  }

});

// SCROLL ANIMATION
const observer = new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";

    }

  });

});

const hiddenElements = document.querySelectorAll(
".about-card,.skill,.project-card,.contact-box a"
);

hiddenElements.forEach((el)=>{

  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  el.style.transition = ".8s";

  observer.observe(el);

});

// PARALLAX EFFECT
document.addEventListener("mousemove",(e)=>{

  const heroImage =
  document.querySelector(".hero-image img");

  let x = (window.innerWidth / 2 - e.pageX) / 40;
  let y = (window.innerHeight / 2 - e.pageY) / 40;

  heroImage.style.transform =
  `translate(${x}px,${y}px)`;

});

// ACTIVE NAV LINK
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

  let current = "";

  sections.forEach((section)=>{

    const sectionTop = section.offsetTop;

    if(window.scrollY >= sectionTop - 200){

      current = section.getAttribute("id");

    }

  });

  navItems.forEach((a)=>{

    a.classList.remove("active");

    if(a.getAttribute("href") === `#${current}`){

      a.classList.add("active");

    }

  });

});

console.log("Portfolio Loaded Successfully");