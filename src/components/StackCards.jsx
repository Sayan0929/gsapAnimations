import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function StackCards() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const resumeCardData = [
    {
      title: "Resume Shortlisting",
    },
    {
      title: "Resume Shortlisting",
    },
    {
      title: "Resume Shortlisting",
    },
    {
      title: "Resume Shortlisting",
    },
    {
      title: "Resume Shortlisting",
    },
    {
      title: "Resume Shortlisting",
    },
  ];

  useEffect(() => {
  const ctx = gsap.context(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    gsap.set(cards.slice(1), { yPercent: 100, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${cards.length * 50}vh`, // Balanced scroll distance
        scrub: 1,
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    cards.forEach((card, i) => {
      if (i === 0) return;

      // Balanced stacking with proper timing
      const staggerDelay = i * 0.5; // Proportional delay between cards
      
      tl.to(cards[i - 1], { 
        yPercent: -15, 
        scale: 0.85, 
        ease: "power2.out",
        duration: 0.6
      }, staggerDelay);
      
      tl.fromTo(card, 
        { yPercent: 100, opacity: 0 }, 
        { 
          yPercent: 0, 
          opacity: 1,
          ease: "power2.out",
          duration: 0.6
        }, 
        staggerDelay
      );
    });
  }, sectionRef);

  return () => ctx.revert();
}, []);


  return (
    <>
      <section
        ref={sectionRef}
        className="relative mx-auto px-6 xl:px-20 py-24 h-screen text-white overflow-hidden"
        style={{
          background: `
    radial-gradient(at top left, #003BD482 0%, transparent 40%),
    radial-gradient(at top right, rgba(106, 0, 212, 0.3) 0%, transparent 40%),
 
    #0B0E11
  `,
        }}
      >
        <div className=" mx-auto text-center mb-4 p-4   z-10 relative">
          <h2 className="text-2xl md:text-4xl font-medium">
            Who's Calling That
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-2 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur. Elit adipiscing sed tincidun
          </p>
        </div>

        {/* CARD STACKING AREA */}
        <div className="relative z-10 px-4 max-w-[1000px] min-h-[650px] md:min-h-[500px] mx-auto overflow-hidden rounded-md">
          {resumeCardData.map((card, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="absolute inset-0 w-full h-full bg-[#1A1C20] rounded-[20px] md:rounded-[30px] p-4 sm:p-6 md:p-8 overflow-hidden shadow-xl border border-white/5 stack-card"
            >
              <div className="flex gap-3 items-center">
                <div className="fakeImg"></div>
                <div className="fakeText">
                  <h3>Where can I get some?</h3>
                  <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Repudiandae, iusto!
                  </p>
                </div>
              </div>
              <div className="flex gap-3 items-center mt-4">
                <div className="fakeText">
                  <p>
                    Artists from across India were invited—each a specialist in
                    their region’s distinctive art form. They were asked to
                    celebrate the sun through their unique visual language. The
                    results were bold and intricate, curvy and straight,
                    colorful and graceful—but above all, they were a joyful
                    tribute to the sun.
                  </p>
                </div>
                <div className="fakeImg"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
