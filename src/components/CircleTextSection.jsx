import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import circleImage from "../assets/molecule.png";

gsap.registerPlugin(ScrollTrigger);

const CircleTextSection = () => {
  const sectionRef = useRef(null);
  const textsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the left image
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=100vh",
        pin: ".left-circle",
        pinSpacing: false,
        anticipatePin: 1,
      });

      const radius = 150; // radius of the circular path
      const total = textsRef.current.length;

      textsRef.current.forEach((text, i) => {
        const angleOffset = (i / total) * 180; // spread texts along half-circle
        gsap.to(text, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=100vh",
            scrub: 1,
          },
          x: () => radius * Math.cos((angleOffset * Math.PI) / 180),
          y: () => -radius * Math.sin((angleOffset * Math.PI) / 180),
          rotation: () => 360 * (i / total), // optional rotation effect
          opacity: 1,
          ease: "none",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !textsRef.current.includes(el)) {
      textsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} style={sectionStyle}>
      <div className="left-circle" style={leftCircleStyle}>
        <img src={circleImage} alt="circle" style={imgStyle} />
      </div>

      <div className="right-texts" style={rightTextsStyle}>
        {["Jason White", "Tim Robinson", "Alejo Salles", "Peter Read", "Philipp Banhardt", "Trent McConaghy"].map(
          (name, i) => (
            <div key={i} ref={addToRefs} style={textStyle}>
              {name}
            </div>
          )
        )}
      </div>
    </section>
  );
};

// Inline CSS for simplicity
const sectionStyle = {
  display: "flex",
  height: "100vh",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(to bottom, #fbb6ce, #a78bfa)",
  padding: "2rem",
};

const leftCircleStyle = {
  width: "50%",
  display: "flex",
  justifyContent: "center",
  position: "relative",
};

const imgStyle = {
  maxHeight: "80vh",
  objectFit: "contain",
};

const rightTextsStyle = {
  width: "50%",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "3rem",
  fontSize: "2.5rem",
  fontWeight: "bold",
  position: "relative",
};

const textStyle = {
  transformOrigin: "center center",
  position: "absolute",
  left: 0,
  top: 0,
  opacity: 0,
};

export default CircleTextSection;
