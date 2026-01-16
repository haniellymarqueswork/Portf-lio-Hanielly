const tl = gsap.timeline({
  defaults: { ease: "power3.out" }
});

tl.from("header", {
  y: -100,
  opacity: 0,
  duration: 0.6
})
.from(".logo", {
  y: -20,
  opacity: 0,
  duration: 0.4
})
.from(".nav-links li", {
  y: -10,
  opacity: 0,
  stagger: 0.15,
  duration: 0.3
}, "-=0.2")
.from(".hero h1", {
  y: 40,
  opacity: 0,
  duration: 0.8
})
.from(".hero p", {
  y: 30,
  opacity: 0,
  duration: 0.6
}, "-=0.4")
.from("#imagem1", {
  y: 30,
  opacity: 0,
  duration: 0.6
}, "-=0.4");



const logo = document.querySelector(".logo");

logo.addEventListener("mouseenter", () => {
  gsap.to(".logo span", {
    y: -4,
    scale: 1.15,
    duration: 0.25
  });
});

logo.addEventListener("mouseleave", () => {
  gsap.to(".logo span", {
    y: 0,
    scale: 1,
    duration: 0.25
  });
});
