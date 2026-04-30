import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTACT = [
    {
        id: 1,
        cntname: "Email",
        cntvalue: "rith172203k@gmail.com"
    },
    {
        id: 2,
        cntname: "College Email",
        cntvalue: "rithish.cs23@bitsathy.ac.in"
    },
    {
        id: 3,
        cntname: "Phone",
        cntvalue: "+91 6369943173"
    },
    {
        id: 4,
        cntname: "Location",
        cntvalue: "Tamil Nadu, India"
    },
    {
        id: 5,
        cntname: "Linkedin",
        cntvalue: "linkedin.com/in/rithish-k-79840032b"
    },
    {
        id: 6,
        cntname: "Github",
        cntvalue: "github.com/RITHISH36"
    }
]
const Contame = ()=>{
    const contameref = useRef(null);

    useGSAP(()=>{
        const contametimeline = gsap.timeline({
            scrollTrigger: {
                trigger: contameref.current,
                start: "top 80%",
                toggleActions: "play none none none",
                once: true,
            },
            defaults: {
                ease: "power2.out",
            },
        });

        contametimeline.from(".contame-num", {
            opacity: 0,
            y: 30,
            duration: 0.6,
        })
        .from(".contame-split", {
            opacity: 0,
            y: 70,
            duration: 0.85,
            stagger: 0.12,
            delay: 0.05,
        }, "-=0.25")
        .from(".contame-left p", {
            opacity: 0,
            y: 40,
            duration: 0.8,
            delay: 0.08,
        }, "-=0.35")
        .from(".contame-detail", {
            opacity: 0,
            x: -45,
            duration: 0.65,
            stagger: 0.08,
            delay: 0.05,
        }, "-=0.25")
        .from(".contame-right input", {
            opacity: 0,
            x: 55,
            duration: 0.65,
            stagger: 0.1,
            delay: 0.08,
        }, "-=0.65")
        .from(".contame-right textarea", {
            opacity: 0,
            x: 55,
            duration: 0.65,
        }, "-=0.25")
        .from(".contame-right button", {
            opacity: 0,
            scale: 0.85,
            duration: 0.65,
            delay: 0.05,
        }, "-=0.2")
    },{ scope: contameref })

    return(
    <>
    <div className="contame-container" ref={contameref}>
      <div className="contame-cnt">
        <div className="contame-num">
         04 - Contact
        </div>
        <div className="contame-title">
            <span className="contame-split">Let's</span>
            <span className="contame-split">Build</span>
            <span className="contame-split">Together</span>
        </div>
        <div className="contame-main">
            <div className="contame-left">
                <p>I am open to frontend and full-stack web development opportunities, internships and project collaborations. I work with React, Node.js, Express.js, MongoDB, MySQL and RESTful APIs.</p>
                <div className="contame-detail-cnt">
                 {CONTACT.map((items,index)=>{
                    return(
                    <>
                    <div key={index} className="contame-detail">
                        <span>{items.cntname}</span>
                        <strong>{items.cntvalue}</strong>
                    </div>
                    </>
                    )
                 })}
                </div>
            </div>
            <div className="contame-right">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message"></textarea>
                <button>Send Message</button>
            </div>
        </div>
      </div>
    </div>
    </>
)
}
export default Contame;
