import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import molecule from "../assets/molecule.png";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const SecondSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  //   useEffect(() => {
  //     const ctx = gsap.context(() => {
  //       // Reset any initial transforms
  //       gsap.set([imageRef.current, textRef.current], {
  //         autoAlpha: 1,
  //         scale: 1
  //       });

  //       gsap.timeline({
  //         scrollTrigger: {
  //           trigger: sectionRef.current,
  //           start: "top top", // Changed from "top bottom"
  //           end: "+=1000", // Reduced from 1500
  //           scrub: 1,
  //           pin: true,
  //           pinSpacing: false,
  //           markers: true,
  //           anticipatePin: 1,
  //         }
  //       })
  //       .to(imageRef.current, {
  //         scale: 4, // Reduced from 6
  //         duration: 2,
  //         ease: "none"
  //       }, 0)
  //       .fromTo(textRef.current, {
  //         autoAlpha: 0,
  //         scale: 0.8
  //       }, {
  //         autoAlpha: 1,
  //         scale: 1,
  //         duration: 1.5,
  //         ease: "power2.out"
  //       }, 0); // Start both animations at the same time

  //     });

  //     return () => ctx.revert();
  //   }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([imageRef.current, textRef.current], {
        autoAlpha: 1,
        scale: 1,
      });

      const scaleFactor = 12;

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=100vh",
            scrub: 1,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          },
        })
        .to(imageRef.current, {
          scale: scaleFactor,
          ease: "none",
          transformOrigin: "center center",
        })
        // .to(
        //   sectionRef.current,
        //   {
        //     autoAlpha: 0, // fade the whole section away
        //   },
        //   ">-0.2"
        // ); // right before pin ends
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="secondSection" ref={sectionRef}>
      {/* Background text */}
      <div className="textBackground">
        <h2 className="revealText" ref={textRef}>
          EXPLORE THE WORLD
        </h2>
        <p className="revealText" ref={textRef}>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry.Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum is simply dummy text of the printing
          and typesetting industry.
        </p>
      </div>

      {/* Frame image with transparent center */}
      <div className="imageContainer">
        <img ref={imageRef} src={molecule} alt="Frame" className="frameImage" />
      </div>
    </section>
  );
};

export default SecondSection;
