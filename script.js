/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
".section, .project-card, .skill-card, .achievement-card, .timeline-item"
);

const revealOnScroll = () => {

    revealElements.forEach((element) => {

        const elementTop =
        element.getBoundingClientRect().top;

        const windowHeight =
        window.innerHeight;

        if(elementTop < windowHeight - 100){

            element.classList.add("show");

        }

    });

};

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();


/* =========================
   ACTIVE NAV LINK
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
        section.offsetTop;

        const sectionHeight =
        section.clientHeight;

        if(
            pageYOffset >=
            sectionTop - 200
        ){
            current =
            section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            ===
            "#" + current
        ){

            link.classList.add("active");

        }

    });

});


/* =========================
   PARTICLES
========================= */

const particleContainer =
document.createElement("div");

particleContainer.className =
"particles";

document.body.appendChild(
particleContainer
);

for(let i = 0; i < 35; i++){

    const particle =
    document.createElement("span");

    particle.className =
    "particle";

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.animationDelay =
    Math.random() * 12 + "s";

    particle.style.animationDuration =
    8 + Math.random() * 12 + "s";

    particleContainer.appendChild(
    particle
    );

}


/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar =
document.querySelector(".navbar");

window.addEventListener(
"scroll",
() => {

    if(window.scrollY > 50){

        navbar.style.background =
        "rgba(5,8,22,.85)";

        navbar.style.backdropFilter =
        "blur(20px)";

    }

    else{

        navbar.style.background =
        "rgba(5,8,22,.55)";

    }

}
);


/* =========================
   HERO PARALLAX
========================= */

window.addEventListener(
"scroll",
() => {

    const hero =
    document.querySelector(".hero");

    const scrollY =
    window.scrollY;

    hero.style.transform =
    `translateY(${scrollY * 0.15}px)`;

}
);


/* =========================
   CONSOLE MESSAGE 😎
========================= */

console.log(
"Portfolio Loaded 🚀"
);