import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import "./index.css";

gsap.registerPlugin(Flip);

const app = document.querySelector("#app");
const small = document.querySelector(".smallImage");
const show = document.querySelector(".imageShow");
const images = [
  document.querySelector(".specialImage"),
  document.querySelector(".specialImage2"),
];
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// blurred glow behind everything, taken from the big image
const glow = document.createElement("div");
glow.className = "glow";
app.prepend(glow);
const setGlow = (img) => (glow.style.backgroundImage = `url("${img.src}")`);
setGlow(show.querySelector("img"));

gsap.set([small, show], { transformPerspective: 900 });

let busy = false;

function swap() {
  const incoming = small.querySelector("img");
  const outgoing = show.querySelector("img");
  busy = true;

  // remove hover tilt before Flip measures
  gsap.killTweensOf([small, show]);
  gsap.set([small, show], { rotationX: 0, rotationY: 0, rotationZ: 0, x: 0, y: 0, scale: 1 });

  const state = Flip.getState([incoming, outgoing]);
  show.appendChild(incoming);
  small.appendChild(outgoing);

  if (calm) {
    setGlow(incoming);
    busy = false;
    return;
  }

  const tl = gsap.timeline({ onComplete: () => (busy = false) });

  tl.add(Flip.from(state, { duration: 1.3, ease: "expo.inOut", absolute: true }), 0)
    // the frames swing in 3D, so the images travel on a curve
    .to(show, {
      keyframes: [
        { rotationY: -28, rotationZ: -5, y: -60, duration: 0.6, ease: "power2.out" },
        { rotationY: 0, rotationZ: 0, y: 0, duration: 0.9, ease: "back.out(1.7)" },
      ],
    }, 0)
    .to(small, {
      keyframes: [
        { rotationY: 40, rotationZ: 10, y: 60, duration: 0.6, ease: "power2.out" },
        { rotationY: 0, rotationZ: 0, y: 0, duration: 0.9, ease: "back.out(1.7)" },
      ],
    }, 0)
    // slanted cut and motion blur in mid-flight
    .to([incoming, outgoing], {
      keyframes: [
        { clipPath: "polygon(12% 0%, 100% 8%, 88% 100%, 0% 92%)", filter: "blur(5px) saturate(1.8)", duration: 0.65 },
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", filter: "blur(0px) saturate(1)", duration: 0.65 },
      ],
    }, 0)
    .to(glow, { opacity: 0, duration: 0.5 }, 0)
    .add(() => setGlow(incoming), 0.5)
    .to(glow, { opacity: 0.45, duration: 0.8 }, 0.55);
}

images.forEach((img) => {
  img.tabIndex = 0;
  const trigger = () => {
    if (!busy && img.parentElement === small) swap();
  };
  img.addEventListener("click", trigger);
  img.addEventListener("keydown", (e) => e.key === "Enter" && trigger());
});

// hover: the small card tilts toward the cursor
small.addEventListener("pointermove", (e) => {
  if (busy || calm) return;
  const r = small.getBoundingClientRect();
  gsap.to(small, {
    rotationY: ((e.clientX - r.left) / r.width - 0.5) * 30,
    rotationX: -((e.clientY - r.top) / r.height - 0.5) * 30,
    scale: 1.08,
    duration: 0.4,
    overwrite: "auto",
  });
});

small.addEventListener("pointerleave", () => {
  if (busy) return;
  gsap.to(small, { rotationX: 0, rotationY: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
});

// page load entrance
if (!calm) {
  busy = true;
  gsap.timeline({ onComplete: () => (busy = false) })
    .from(show, { x: 200, rotationY: -45, opacity: 0, duration: 1.4, ease: "expo.out" })
    .from(small, { x: -150, rotationZ: -20, opacity: 0, duration: 1, ease: "back.out(1.7)" }, 0.25);
}