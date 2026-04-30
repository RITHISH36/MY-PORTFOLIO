
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css"
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SKILL = [
    {
        id: 1,
        skillname: "React Js"
    },
    {
        id: 2,
        skillname: "Node Js"
    },
    {
        id: 3,
        skillname: "Python"
    },
    {
        id: 4,
        skillname: "C/C++"
    },
    {
        id: 5,
        skillname: "Java"
    },
    {
        id: 6,
        skillname: "Javascript"
    },
    {
        id: 7,
        skillname: "MongoDb"
    },
    {
        id: 8,
        skillname: "MySQL"
    },
    {
        id: 9,
        skillname: "Express Js"
    },
    {
        id: 10,
        skillname: "HTML"
    },
    {
        id: 11,
        skillname: "CSS"
    },
    {
        id: 12,
        skillname: "GSAP"
    },
    {
        id: 13,
        skillname: "Lenis"
    },
    {
        id: 14,
        skillname: "Git"
    },
    {
        id: 15,
        skillname: "Github"
    },
    {
        id: 16,
        skillname: "RESTful APIs"
    },
    {
        id: 17,
        skillname: "DSA"
    },
    {
        id: 18,
        skillname: "Responsive Design"
    },
    {
        id: 19,
        skillname: "Frontend Architecture"
    },
    {
        id: 20,
        skillname: "Backend Basics"
    },
    {
        id: 21,
        skillname: "System Design"
    },
    {
        id: 22,
        skillname: "Problem Solving"
    },
    {
        id: 23,
        skillname: "OOP"
    }
]
const About = () => {
    const aboutref = useRef(null);

    useGSAP(()=>{
        const abouttimeline = gsap.timeline({
            scrollTrigger: {
                trigger: aboutref.current,
                start: "top 78%",
                toggleActions: "play none none none",
                once: true,
            },
            defaults: {
                ease: "power2.out",
            },
        });

        abouttimeline.from(".about-swiper", {
            opacity: 0,
            y: 45,
            duration: 0.8,
        })
        .from(".about-title", {
            opacity: 0,
            y: 30,
            duration: 0.65,
            delay: 0.05,
        }, "-=0.4")
        .from(".spilt-title", {
            opacity: 0,
            y: 70,
            duration: 0.85,
            stagger: 0.12,
        }, "-=0.25")
        .from(".My-img", {
            opacity: 0,
            x: -80,
            duration: 1,
            delay: 0.08,
        }, "-=0.2")
        .from(".My-img img", {
            scale: 1.12,
            duration: 1.1,
        }, "-=1")
        .from(".current-year", {
            opacity: 0,
            scale: 0.75,
            duration: 0.75,
            delay: 0.08,
        }, "-=0.55")
        .from(".about-desc p", {
            opacity: 0,
            y: 45,
            duration: 0.9,
            delay: 0.1,
        }, "-=0.55")
        .from(".skill-container", {
            opacity: 0,
            y: 24,
            duration: 0.45,
            stagger: 0.035,
            delay: 0.08,
        }, "-=0.25")
    },{ scope: aboutref })

    return (
        <>
            <div className="about-container" ref={aboutref}>
                <div className="about-cnt">
                    <div className="about-swiper">
                        <Swiper modules={[Autoplay]}
                            spaceBetween={50}
                            speed={1000}
                            slidesPerView="auto" loop={true} autoplay={{ delay: 0, disableOnInteraction: false }} className="swiper" >

                            <SwiperSlide ><span className="swiper-dot"></span>React js</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Node js</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Express js</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Gsap</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>lenis</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Mongodb</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>MySQL</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>RESTful APIs</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Git</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Github</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Javascript</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>HTML</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>CSS</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Python</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Java</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>C</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>C++</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>DSA</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Responsive Design</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Frontend Architecture</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Backend Basics</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>System Design</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>Problem Solving</SwiperSlide>
                            <SwiperSlide ><span className="swiper-dot"></span>OOP</SwiperSlide>

                        </Swiper>
                    </div>
                    <div className="about-myprofile">
                        <div className="about-title">
                            01 - about
                        </div>
                        <div className="about-me-title">
                            <span className="spilt-title">who</span>
                            <span className="spilt-title">i</span>
                            <span className="spilt-title">am</span>
                        </div>
                        <div className="about-me">
                            <div className="My-img">
                                <img src="/My-project.jpg" alt="My-project" />
                            </div>
                            <div className="current-year">
                              <strong>7.11</strong>
                              <span>CGPA</span>
                            </div>
                            <div className="about-desc">
                                <p>I am Rithish K, a Full-Stack Developer with an interest in building scalable and user-friendly web applications. I have experience working with technologies such as React, Node.js, and modern web frameworks. I focus on developing responsive interfaces and efficient backend systems while maintaining clean and structured code. I am continuously learning and improving my skills to stay updated with current technologies.</p>
                                <div className="about-skill">
                                   {SKILL.map((items,index)=>{
                                    return(
                                    <>
                                    <div className="skill-container" key={index}>
                                    <span>{items.skillname}</span>
                                    </div>
                                    </>
                                    )
                                   })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default About;
