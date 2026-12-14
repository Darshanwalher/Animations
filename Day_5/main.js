import { gsap } from "gsap";  
import { SplitText } from "gsap/SplitText";
import "./index.css";


gsap.registerPlugin(SplitText);


const split = new SplitText(".title h1",{
    type: "chars,words,lines",
    wordsClass: 'titleWord',
    charsClass: 'titleChar',
});


gsap.from(split.chars, {
    yPercent: 100,
    opacity: 0,
    duration: 1.2 ,
    ease: "expo.out",
    stagger: {
        each: 0.04,
        from: "end",
    },
})