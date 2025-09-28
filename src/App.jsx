import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";
import SecondSection from "./components/SecondSection";
import CircleTextSection from "./components/CircleTextSection";
import StackCards from "./components/StackCards";
import FallingCapsules from "./components/FallingCapsules";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Global ScrollTrigger refresh for smooth transitions
ScrollTrigger.config({
  autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
  ignoreMobileResize: true,
  syncInterval: 16, // 60fps
});

// Batch refresh for better performance
ScrollTrigger.batch("section", {
  onEnter: () => ScrollTrigger.refresh(),
  onLeave: () => ScrollTrigger.refresh(),
});

function App() {
  const titleRef = useRef(null);
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a timeline for sequenced animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100vh",
          scrub: 1,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Sequence 1: Title shrink and move up
      tl.to(titleRef.current, {
        scale: 0.7,
        y: -100,
        duration: 1,
      })

        // Sequence 2: Cards fade in and move up
        .to(
          cardsContainerRef.current,
          {
            autoAlpha: 1,
            y: -50, // Adjust this value to position cards relative to title
            duration: 1,
          },
          "-=0.5"
        ) // Overlap slightly with title animation

        // Sequence 3: Individual cards stagger animation
        .fromTo(
          cardsRef.current,
          {
            autoAlpha: 0,
            y: 50,
          },
          {
            autoAlpha: 1,
            y: 0,
            // stagger: 0.3,
            duration: 1,
          },
          "-=0.3"
        );

      // Second section animations with clip-path reveal
    });

    // Refresh ScrollTrigger after all animations are set up
    ScrollTrigger.refresh();

    return () => ctx.revert(); // Cleanup
  }, []);

  // Global ScrollTrigger refresh on window resize
  useEffect(() => {
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Add cards to ref array
  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div className="app-container">
      <section className="firstSection" ref={sectionRef}>
        <div className="titleCont">
          <h1 className="title" ref={titleRef}>
            Hello <br />
            World !
          </h1>
        </div>

        <div className="scrollUpReveal" ref={cardsContainerRef}>
          <div className="scrollUp" ref={addToRefs}>
            <h2>Lorem ipsum, dolor</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis
              consequuntur optio quae, dolore obcaecati aperiam totam velit
              repellat repellendus distinctio odio et in, iste perferendis est
              sed officiis iure. Ipsa!
            </p>
          </div>
          <div className="scrollUp" ref={addToRefs}>
            <h2>Lorem ipsum, dolor</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis
              consequuntur optio quae, dolore obcaecati aperiam totam velit
              repellat repellendus distinctio odio et in, iste perferendis est
              sed officiis iure. Ipsa!
            </p>
          </div>
        </div>
      </section>

      <SecondSection />
      <FallingCapsules />
      <StackCards />
      <div className="h-[40vh]"></div>
    </div>
  );
}

export default App;
