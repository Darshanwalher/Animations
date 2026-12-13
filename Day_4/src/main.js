import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// start state: small rounded card, name on both sides
gsap.set(".imageDiv", {
    scale: 0.3,
    borderRadius: "80px", // looks like 24px at 0.3 scale
});

gsap.set(".imageDiv img", {
    scale: 1.25,
    filter: "grayscale(100%) brightness(0.7)",
});

gsap.set(".content", {
    gap: "33vw",
});

const t1 = gsap.timeline({
    defaults: { duration: 1, ease: "power2.inOut" },
    scrollTrigger: {
        trigger: ".page2",
        start: "top top",
        end: "+=200%",
        scrub: 1.2, // soft catch-up instead of 1:1 scroll
        pin: true,
    },
});

t1.to(".imageDiv", { scale: 1, borderRadius: "0px" })
    .to(".imageDiv img", { scale: 1, filter: "grayscale(0%) brightness(1)" }, "<")
    .to(".content", { gap: "1.5vw", y: "38vh" }, "<")
    .to(".content h1", { letterSpacing: "0.06em" }, "<")
    .to({}, { duration: 0.35 }); // short hold on the final frame