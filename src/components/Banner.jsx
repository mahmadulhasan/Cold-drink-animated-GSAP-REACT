import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

gsap.registerPlugin(ScrollTrigger)

const Banner = () => {

    useGSAP(()=>{
        gsap.to('#bannerscroll', {
            x: '-100%',
            ease:'none',
            scrollTrigger:{
                trigger:'#banner',
                start:'top bottom',
                end:'bottom top',
                scrub:true,
            }   
            
        })
    })

  return (
    <div id='banner' className='w-full flex flex-col gap-10 p-10  overflow-hidden'>

        <div className="flex flex-col leading-tight">
            <span className="font-bold text-[clamp(2rem,5vw,10rem)]">TROPICAL </span>
            <span className="font-bold text-[clamp(2rem,5vw,10rem)]">BERRY</span>
        </div>

        <div id='bannerscroll' className="rounded-3xl  scroll-left">
            <div className="scroll-content flex flex-row gap-5">
            <img src="/banner3.png" alt="Banner 1" className=" h-[30vh] object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner1.png" alt="Banner 2" className=" h-[30vh] mt-5 object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner2.webp" alt="Banner 2" className="h-[30vh] object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner4.png" alt="Banner 2" className=" h-[30vh] mt-5 object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner3.png" alt="Banner 1" className=" h-[30vh] object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner1.png" alt="Banner 2" className=" h-[30vh] mt-5 object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner2.webp" alt="Banner 2" className="h-[30vh] object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner4.png" alt="Banner 2" className=" h-[30vh] mt-5 object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner3.png" alt="Banner 1" className=" h-[30vh] object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner1.png" alt="Banner 2" className=" h-[30vh] mt-5 object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner2.webp" alt="Banner 2" className="h-[30vh] object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            <img src="/banner4.png" alt="Banner 2" className=" h-[30vh] mt-5 object-cover rounded-3xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)]" />
            </div>
        </div>
      
    </div>
  )
}

export default Banner
