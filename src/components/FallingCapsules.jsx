import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(Draggable, InertiaPlugin, ScrollTrigger);

const words = [
  "Hello", "World", "Capsule", "Fun", "Jump",
  "React", "GSAP", "Scroll", "Drag", "Fly"
];

const FallingCapsules = () => {
  const sectionRef = useRef(null);
  const capsulesRef = useRef([]);

  const addCapsuleRef = (el) => {
    if (el && !capsulesRef.current.includes(el)) {
      capsulesRef.current.push(el);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const capsules = capsulesRef.current;
    const sectionHeight = section.offsetHeight;

    // Only trigger falling when section enters viewport
    ScrollTrigger.create({
      trigger: section,
      start: "top center",
      onEnter: () => {
        capsules.forEach((capsule) => {
          const startX = Math.random() * (section.offsetWidth - 60);
          const startRot = Math.random() * 360;

          gsap.set(capsule, { x: startX, y: -50, rotation: startRot });

          gsap.to(capsule, {
            y: sectionHeight - 40,
            rotation: "+=360",
            duration: 1.5 + Math.random() * 1.5,
            ease: "bounce.out",
            onComplete: () => {
              Draggable.create(capsule, {
                type: "x,y",
                edgeResistance: 0.8,
                inertia: true,
                bounds: section,
                cursor: "grab",
              });
            },
          });
        });
      },
    });
  }, []);

  const capsules = Array.from({ length: 20 });

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        background: "#111",
        overflow: "hidden",
      }}
    >
      {capsules.map((_, i) => {
        const word = words[Math.floor(Math.random() * words.length)];
        return (
          <div
            key={i}
            ref={addCapsuleRef}
            style={{
              position: "absolute",
              width: "60px",
              height: "30px",
              borderRadius: "15px",
              background: `hsl(${Math.random() * 360}, 70%, 50%)`,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
              fontWeight: "bold",
              userSelect: "none",
            }}
          >
            {word}
          </div>
        );
      })}
    </section>
  );
};

export default FallingCapsules;
