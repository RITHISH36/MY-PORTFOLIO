import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Navigation = ()=>{
    const naviref = useRef(null);

    useGSAP(()=>{
      const navitimeline = gsap.timeline({ delay: 0.15 });

      navitimeline.from(".navigation-container", {
        opacity: 0,
        y: -25,
        duration: 0.8,
        ease: "power2.out",
      })
      .from(".navi-title", {
        opacity: 0,
        x: -25,
        duration: 0.55,
        ease: "power2.out",
      }, "-=0.45")
      .from(".navi-button li", {
        opacity: 0,
        y: -15,
        duration: 0.45,
        delay: 0.05,
        stagger: 0.08,
        ease: "power2.out",
      }, "-=0.35")
    },{ scope: naviref })

    return(
    <>
    <div className="navigation-container" ref={naviref}>
     <div className="navigation-bar">
      <div className="navi-title">
        <h2>Rithish K</h2>
      </div>
      <div className="navi-button">
       <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skill">Skill</a></li>
        <li><a href="#project">Project</a></li>
        <li><a href="#contame">Contame</a></li>
       </ul>
      </div>
     </div>
    </div>
    </>
)
}
export default Navigation;
