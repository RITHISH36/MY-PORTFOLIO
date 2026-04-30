import { Icon } from "@iconify/react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SKill_TITLE =[
    {
        id: 1,
        skillname: "Javascript",
        percentage: 88,
        icon: "logos:javascript"
    },
    {
        id: 2,
        skillname: "React Js",
        percentage: 86,
        icon: "logos:react"
    },
    {
        id: 3,
        skillname: "Node Js",
        percentage: 78,
        icon: "logos:nodejs-icon"
    },
    {
        id: 4,
        skillname: "Express Js",
        percentage: 76,
        icon: "skill-icons:expressjs-light"
    },
    {
        id: 5,
        skillname: "MongoDb",
        percentage: 74,
        icon: "logos:mongodb-icon"
    },
    {
        id: 6,
        skillname: "MySQL",
        percentage: 76,
        icon: "logos:mysql"
    },
    {
        id: 7,
        skillname: "HTML",
        percentage: 92,
        icon: "logos:html-5"
    },
    {
        id: 8,
        skillname: "CSS",
        percentage: 90,
        icon: "logos:css-3"
    },
    {
        id: 9,
        skillname: "Python",
        percentage: 80,
        icon: "logos:python"
    },
    {
        id: 10,
        skillname: "Java",
        percentage: 70,
        icon: "logos:java"
    },
    {
        id: 11,
        skillname: "C",
        percentage: 72,
        icon: "logos:c"
    },
    {
        id: 12,
        skillname: "C++",
        percentage: 72,
        icon: "logos:c-plusplus"
    },
    {
        id: 13,
        skillname: "GSAP",
        percentage: 74,
        icon: "simple-icons:greensock"
    },
    {
        id: 14,
        skillname: "Lenis",
        percentage: 70,
        icon: "mdi:gesture-swipe"
    },
    {
        id: 15,
        skillname: "Git",
        percentage: 82,
        icon: "logos:git-icon"
    },
    {
        id: 16,
        skillname: "Github",
        percentage: 82,
        icon: "mdi:github"
    },
    {
        id: 17,
        skillname: "RESTful APIs",
        percentage: 78,
        icon: "mdi:api"
    },
    {
        id: 18,
        skillname: "DSA",
        percentage: 76,
        icon: "mdi:graph-outline"
    },
    {
        id: 19,
        skillname: "Responsive Design",
        percentage: 86,
        icon: "mdi:responsive"
    },
    {
        id: 20,
        skillname: "Frontend Architecture",
        percentage: 80,
        icon: "mdi:application-brackets-outline"
    },
    {
        id: 21,
        skillname: "Backend Basics",
        percentage: 74,
        icon: "mdi:server"
    },
    {
        id: 22,
        skillname: "System Design",
        percentage: 72,
        icon: "mdi:sitemap-outline"
    },
    {
        id: 23,
        skillname: "Problem Solving",
        percentage: 84,
        icon: "mdi:puzzle-outline"
    },
    {
        id: 24,
        skillname: "OOP",
        percentage: 76,
        icon: "mdi:cube-outline"
    }
]
const Skill = ()=>{
    const skillref = useRef(null);

    useGSAP(()=>{
      const skilltimeline = gsap.timeline({
        scrollTrigger: {
          trigger: skillref.current,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
        defaults: {
          ease: "power2.out",
        },
      });

      skilltimeline.from(".skill-num", {
        opacity: 0,
        y: 30,
        duration: 0.6,
      })
      .from(".skill-split", {
        opacity: 0,
        y: 65,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.05,
      }, "-=0.25")
      .from(".skill-card", {
        opacity: 0,
        y: 55,
        duration: 0.75,
        stagger: 0.055,
        delay: 0.08,
      }, "-=0.3")
      .fromTo(".percentage-fill",
        {
          scaleX: 0,
          transformOrigin: "left center",
        },
        {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.035,
          delay: 0.05,
        },
        "-=0.45"
      )
    },{ scope: skillref })

    return(
    <>
    <div className="Skill-container" ref={skillref}>
      <div className="skill-cnt">
        <div className="skill-num">
         03 - Skill
        </div>
        <div className="skill-title">
            <span className="skill-split">what</span>
            <span className="skill-split">i</span>
            <span className="skill-split">build</span>
            <span className="skill-split">with</span>
        </div>
        <div className="skill-card-cnt">
         {SKill_TITLE.map((items,index)=>{
            return(
            <>
            <div key={index} className="skill-card">
                <div className="skill-icon">
                    <Icon icon={items.icon} />
                </div>
                {items.skillname}
                <div className="percentage">
                <div className="percentage-fill" style={{width:`${items.percentage}%`}}></div>
             </div>
            </div>
             
            </>
            )
         })
            
         }
        
        </div>
      </div>
    </div>
    </>
)
}
export default Skill;
