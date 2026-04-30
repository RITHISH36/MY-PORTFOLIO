import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Project = ()=>{
    const projectpageref = useRef(null);

    useGSAP(()=>{
      const projecttimeline = gsap.timeline({
        scrollTrigger: {
          trigger: projectpageref.current,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
        defaults: {
          ease: "power2.out",
        },
      });

      projecttimeline.from(".project-num", {
        opacity: 0,
        y: 30,
        duration: 0.6,
      })
      .from(".pro-title-split", {
        opacity: 0,
        y: 65,
        duration: 0.85,
        stagger: 0.12,
        delay: 0.05,
      }, "-=0.25")
      .from(".Project", {
        opacity: 0,
        x: 85,
        duration: 0.9,
        stagger: 0.18,
        delay: 0.08,
      }, "-=0.3")
    },{ scope: projectpageref })

    return(
    <>
    <div className="project-container" ref={projectpageref}>
      <div className="project-cnt">
      <div className="project-num">
         02 - work
      </div>
      <div className="project-title">
        <span className="pro-title-split">Things</span>
        <span  className="pro-title-split">I've</span>
        <span  className="pro-title-split">Made</span>
      </div>
      <div className="Project">
        <a  style={{textDecoration:"none", color:"inherit"}} target="_blank" href="https://jarvis-ai-educational-ai.vercel.app/">
        jarvis ai educational platform</a>
      </div>
      <div className="Project">
       <a style={{textDecoration:"none",color:"inherit"}}  target="_blank" href="https://expense-frontend-delta-seven.vercel.app/"> 
        full-stack expense management system
        </a>
      </div>
      <div className="Project">
        <a  style={{textDecoration:"none",color:"inherit"}} target="_blank" href="https://github.com/RITHISH36/KURAL_DUMMY">
        full-stack kural citizen issue reporting platform
        </a>
      </div>
      </div>
    </div>
    </>
    )
}
export default Project;
