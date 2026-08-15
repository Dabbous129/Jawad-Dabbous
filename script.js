(function () {

  "use strict";


  /* =========================
     SMOOTH SCROLL
  ========================= */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

      const targetId = this.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        e.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });



  /* =========================
     MOBILE HAMBURGER MENU
  ========================= */

  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");


  if (hamburger && mobileNav) {


    hamburger.addEventListener("click", () => {


      mobileNav.classList.toggle("open");


      const expanded =
        hamburger.getAttribute("aria-expanded") === "true";


      hamburger.setAttribute(
        "aria-expanded",
        String(!expanded)
      );


    });



    document.querySelectorAll(".mobile-nav a").forEach(link => {


      link.addEventListener("click", () => {


        mobileNav.classList.remove("open");


        hamburger.setAttribute(
          "aria-expanded",
          "false"
        );


      });


    });


  }




  /* =========================
     HERO PARALLAX
  ========================= */


  const heroObject = document.querySelector(".device-wrap");


  if (heroObject) {


    document.addEventListener("mousemove", e => {


      const x =
        (window.innerWidth / 2 - e.clientX) / 40;


      const y =
        (window.innerHeight / 2 - e.clientY) / 40;



      heroObject.style.transform =
        `translate(${x}px, ${y}px)`;


    });



    document.addEventListener("mouseleave", () => {


      heroObject.style.transform =
        "translate(0,0)";


    });


  }




  /* =========================
     SCROLL REVEAL
  ========================= */


  const revealElements =
    document.querySelectorAll(
      ".skill-card, .service-card, .project-card, .timeline-card, .about-stat, .member-pill"
    );


  revealElements.forEach(el => {

    el.classList.add("reveal");

  });



  const observer =
    new IntersectionObserver(entries => {


      entries.forEach(entry => {


        if(entry.isIntersecting){


          entry.target.classList.add("show");


          observer.unobserve(entry.target);


        }


      });


    },
    {
      threshold:0.15
    });



  revealElements.forEach(el => {


    observer.observe(el);


  });





  /* =========================
     CARD TILT EFFECT
  ========================= */


  const cards =
    document.querySelectorAll(".interactive");



  cards.forEach(card => {


    card.addEventListener("mousemove", e => {


      const rect =
        card.getBoundingClientRect();



      const x =
        e.clientX - rect.left;



      const y =
        e.clientY - rect.top;



      const rotateX =
        ((y / rect.height) - 0.5) * 10;



      const rotateY =
        ((x / rect.width) - 0.5) * 10;



      card.style.transform =
        `
        perspective(700px)
        rotateX(${-rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-5px)
        `;



    });



    card.addEventListener("mouseleave", () => {


      card.style.transform = "";

    });



  });





  /* =========================
     HEADER HIDE / SHOW
  ========================= */


  const header =
    document.querySelector(".site-header");


  let lastScroll = 0;



  window.addEventListener("scroll", () => {


    const current =
      window.scrollY;



    if(current > lastScroll && current > 120){


      header.style.transform =
        "translateY(-100%)";


    }else{


      header.style.transform =
        "translateY(0)";


    }



    lastScroll = current;



  });





  /* =========================
     FOOTER YEAR
  ========================= */


  const year =
    document.getElementById("year");



  if(year){


    year.textContent =
      new Date().getFullYear();


  }





  /* =========================
     TOAST FUNCTION
     (future use)
  ========================= */


  window.showToast = function(message){


    const toast =
      document.getElementById("toast");


    if(!toast) return;



    toast.textContent = message;


    toast.style.opacity = "1";


    toast.style.transform =
      "translateY(0)";



    setTimeout(() => {


      toast.style.opacity = "0";


      toast.style.transform =
        "translateY(10px)";


    },2000);



  };

/* ==========================
   ABOUT SVG SCROLL ANIMATION
========================== */

const profileSVG = document.querySelector(".profile-svg");

if(profileSVG){

  const svgObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

      if(entry.isIntersecting){

        profileSVG.classList.add("animate");

        svgObserver.unobserve(profileSVG);

      }

    });

  },{
    threshold:0.5
  });


  svgObserver.observe(profileSVG);

}

})();

/* =========================================================
   GLOBAL CURSOR TRACKER
========================================================= */

const cursorGlow = document.querySelector(".cursor-glow");
const cursorDot = document.querySelector(".cursor-dot");

let mouseX = 0;
let mouseY = 0;

let glowX = 0;
let glowY = 0;

let dotX = 0;
let dotY = 0;


/* Track mouse */

document.addEventListener("mousemove", (e) => {

  mouseX = e.clientX;
  mouseY = e.clientY;

  document.body.classList.add("cursor-active");

});


/* Smooth animation */

function animateCursor() {

  /* Glow follows slowly */

  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;

  /* Dot follows faster */

  dotX += (mouseX - dotX) * 0.25;
  dotY += (mouseY - dotY) * 0.25;


  cursorGlow.style.left = `${glowX}px`;
  cursorGlow.style.top = `${glowY}px`;

  cursorDot.style.left = `${dotX}px`;
  cursorDot.style.top = `${dotY}px`;


  requestAnimationFrame(animateCursor);

}

animateCursor();


/* =========================================================
   INTERACTIVE ELEMENTS
========================================================= */

const interactiveElements = document.querySelectorAll(
  "a, button, .skill-card, .project-card, .service-card, .about-stat, .timeline-card, .contact-icon"
);


interactiveElements.forEach((element) => {

  element.addEventListener("mouseenter", () => {
    document.body.classList.add("cursor-hover");
  });


  element.addEventListener("mouseleave", () => {
    document.body.classList.remove("cursor-hover");
  });

});


/* Hide tracker when leaving the browser */

document.addEventListener("mouseleave", () => {

  document.body.classList.remove("cursor-active");

});


document.addEventListener("mouseenter", () => {

  document.body.classList.add("cursor-active");

});