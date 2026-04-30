import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Herosection = ()=>{
    const heroref = useRef(null);

    useGSAP(()=>{
        const herotimeline = gsap.timeline({ delay: 0.25 });

        herotimeline.from(".hero-title span", {
            opacity: 0,
            y: 80,
            duration: 0.85,
            stagger: 0.14,
            ease: "power3.out",
        })
        .from(".hero-dec", {
            opacity: 0,
            y: 35,
            duration: 0.75,
            ease: "power2.out",
        }, "-=0.35")
        .from(".hero-downbutton", {
            opacity: 0,
            scale: 0.85,
            duration: 0.7,
            ease: "back.out(1.5)",
        }, "-=0.25")
        .from(".hero-scroll", {
            opacity: 0,
            x: 30,
            duration: 0.65,
            ease: "power2.out",
        }, "-=0.45")
    },{ scope: heroref })

    const handleViewWork = ()=>{
        document.getElementById("project")?.scrollIntoView({behavior:"smooth"});
    }

    return(
    <>
    <div className="Hero-container" ref={heroref}>
      <div className="Hero-cnt">
        <div className="hero-scroll">
         <span>scroll down</span>
        </div>
       <div className="Hero-section">
        <div className="hero-title">
        <span>Full Stack </span>
        <span>Web </span>
        <span>Developer</span>
        </div>
        <div className="hero-dec">
         <span>Computer Science student building responsive full-stack web applications using React, Node.js, Express.js, MongoDB and clean frontend design.</span>
        </div>
       </div>
       <div className="hero-downbutton">
          <button onClick={handleViewWork}><b>View Work</b></button>
       </div>
      </div>
    </div>
    </>
)
}
export default Herosection;
