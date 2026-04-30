import About from "./About";
import Herosection from "./Herosectiom";
import Navigation from "./Navigation";
import Project from "./Project";
import Skill from "./Skill";
import Contame from "./Contame";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Home =()=>{
    const portfolioref = useRef(null);
    const homeref = useRef(null);
    const aboutref = useRef(null);
    const projectref = useRef(null);
    const skillref = useRef(null);
    const contameref = useRef(null);

    useGSAP(()=>{
      const sectionref = [
        { ref: homeref, delay: 0 },
        { ref: aboutref, delay: 0.1 },
        { ref: projectref, delay: 0.15 },
        { ref: skillref, delay: 0.2 },
        { ref: contameref, delay: 0.25 },
      ];

      sectionref.forEach((items)=>{
        gsap.fromTo(
          items.ref.current,
          {
            opacity: 0,
            y: 90,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            delay: items.delay,
            ease: "power2.out",
            scrollTrigger: {
              trigger: items.ref.current,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        )
      })
    },{ scope: portfolioref })

    return(
    <>
      <Navigation/>
    <div className="profoilo" ref={portfolioref}>
        <section id="home" ref={homeref}>
       <Herosection/>
        </section> 
     <section id="about" ref={aboutref} style={{height:"150vh"}}>
        <About/>
     </section>
     <section id="project" ref={projectref}>
      <Project/>
     </section>
     <section id="skill" ref={skillref}>
      <Skill/>
     </section>
     <section id="contame" ref={contameref}>
      <Contame/>
     </section>
    </div>
    </>
)
}
export default Home;
