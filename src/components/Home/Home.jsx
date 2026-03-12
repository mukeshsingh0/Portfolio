import React from 'react'
import "./Home.css"
import cv from "../../assets/RecentCv.pdf"
import man from "../../assets/man.png"
import TypingEffect from "react-typing-effect"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
function Home() {

useGSAP(()=>{
  let tl1=gsap.timeline();
  tl1.from(".line1",{
    y:80,
    duration:1,
    opacity:0
  })
  tl1.from(".line2",{
    y:80,
    duration:1,
    opacity:0
  })
  tl1.from(".line3",{
    y:80,
    duration:1,
    opacity:0
  })
  gsap.from(".righthome img",{
    x:200,
    duration:1,
    opacity:0
  })
})
  return (
    <div id="home">
<div className="lefthome">
<div className="homedetails">
    <div className="line1">I'M</div>
    <div className="line2">MUKESH SINGH</div>
    <div className="line3">
      <TypingEffect
      text={["WEB DEVELOPER","SOFTWARE DEVELOPER","DATA ANALYST"]}
      speed={100}
      eraseSpeed={50}
      eraseDelay={1000}
      typingDelay={500}
      cursor='|'
      />
    </div>
    {/* <button>HIRE ME</button> */}
    <a href="https://github.com/mukeshsingh0" target="_blank" rel="noopener noreferrer">
<button className="githubbtn">GITHUB</button>
</a>
    <a href={cv} target="_blank" rel="noopener noreferrer">
      <button className="cvbtn">VIEW CV</button>
    </a>
</div>
</div>
<div className="righthome">
    <img src={man} alt="" />
</div>
    </div>
  )
}

export default Home
