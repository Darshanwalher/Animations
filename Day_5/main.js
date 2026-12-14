import { gsap } from "gsap";  
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Flip } from "gsap/Flip";
import "./index.css";


gsap.registerPlugin(SplitText, Draggable, InertiaPlugin, Flip);


// const split = new SplitText(".title h1",{
//     type: "chars,words,lines",
//     wordsClass: 'titleWord',
//     charsClass: 'titleChar',
// });


// gsap.from(split.chars, {
//     yPercent: 100,
//     opacity: 0,
//     duration: 1.2 ,
//     ease: "expo.out",
//     stagger: {
//         each: 0.04,
//         from: "end",
//     },
// })

Draggable.create(".box", {
    bounds: "#app",
    type: "x,y",
    edgeResistance: 1,
    interia: true,
    inertia: {
        resistance: 100,
        minSpeed: 100,
        endSpeed: 0,
    },
})