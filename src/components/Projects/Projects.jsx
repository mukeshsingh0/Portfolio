import React from 'react'
import Card from '../Card/Card'
import realtime from "../../assets/realtime.png"
import fw from "../../assets/fw.png"
import social from "../../assets/social.png"
import amazon from "../../assets/amazon.png"
import hotel from "../../assets/hotel.png"
import ise from "../../assets/ise.png"
import "./Projects.css"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function Projects() {
useGSAP(()=>{
  gsap.from("#para",{
    y:100,
    duration:1,
    opacity:0,
    stagger:1,
    scrollTrigger:{
      trigger:"#para",
      scroll:"body",
      scrub:2,
   
      start:"top 80%",
      end:"top 30%",

    }
  })
  gsap.from(".slider",{
    y:100,
    duration:1,
    opacity:0,
    stagger:1,
    scrollTrigger:{
      trigger:".slider",
      scroll:"body",
      scrub:2,
   
      start:"top 80%",
      end:"top 30%",

    }
  })
   
})
  return (
    <div id="projects">
        <h1 id="para">i'm  Fresher and Looking for job</h1>
        <div className="slider">
<Card title="RealTime ChatApp" image={realtime}/>
<Card title="Hotel Booking System" image={hotel}/>
<Card title="Social Media App" image={social}/>
<Card title="Amazon Sales Dashboard" image={amazon}/>
{/* <Card title="AI BACKGROUND REMOVER" image={br}/>
<Card title="IMAGE SEARCH ENGINE" image={ise}/> */}
        </div>
    </div>
  )
}

export default Projects
