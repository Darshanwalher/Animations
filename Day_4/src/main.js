import './style.css'
import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.to(".box",{
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
    delay: 1.9
})