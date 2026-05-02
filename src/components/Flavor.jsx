import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'


gsap.registerPlugin(ScrollTrigger)
const Flavor = () => {
    useGSAP(() => {
        gsap.from('#flavor img', {
            scale: 0.1,
            duration: 1,
            opacity: 0,
            stagger: 0.2,
            scrollTrigger: {
                trigger: '#flavor',
                start: 'top 50%',
                end: 'top top',
                scrub: true,
            }
        })
    })
    return (
        <div id='flavor' className='w-full h-screen flex flex-row gap-0'>
            <div className="w-1/3 h-screen flex flex-col gap-5 items-center justify-center bg-[url('/bg1.jpg')] bg-cover bg-center bg-no-repeat bg-opacity-50">
                <img src="/can1.png" alt="" className="wiggle" />
                <span className="text-[#752A2A] font-bold lexend text-3xl backdrop-blur-sm">SWEET FRUITY</span>
            </div>
            <div className="w-1/3 h-screen flex flex-col gap-5 items-center justify-center bg-[url('/bg2.jpg')] bg-cover bg-center bg-no-repeat bg-opacity-50">
                <img src="/can2.png" alt="" className="wiggle" />
                <span className="text-[#E6BF94] font-bold lexend text-3xl backdrop-blur-sm">TANGY CITRUS</span>
            </div>
            <div className="w-1/3 h-screen flex flex-col gap-5 items-center justify-center bg-[url('/bg3.jpg')] bg-cover bg-center bg-no-repeat bg-opacity-50">
                <img src="/can3.png" alt="" className="wiggle" />
                <span className="text-[#C3A71D] font-bold lexend text-3xl backdrop-blur-sm">CREEPY CANDY</span>
            </div>
        </div>
    )
}

export default Flavor
