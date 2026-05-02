import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const Hero = () => {


    useGSAP(()=>{
        gsap.from('#heroimg',{
            scale:0,
            duration:2,
            delay:0.5,
            ease: "elastic.out(1,0.3)",
        })
    })



    return (
        <div className='h-screen w-full relative flex flex-col gap- items-center justify-center bg-gradient-to-b from-[#CAF588] to-[#ffffff]'>

            <div className=" z-10 scroll-row scroll-left">
                <div className="scroll-content flex flex-row items-center gap-5 leading-[0.8]">
                    <h1 className="lexend font-bold text-[clamp(4rem,18vw,20rem)] text-center capitalize whitespace-nowrap">
                        BOOSTING IMMUNITY
                    </h1>
                    <img src="arrow.svg" alt="arrow" className='lg:w-24 md:w-18 w-10 text-[#CAF588]' />
                    <h1 className="lexend font-bold text-[clamp(4rem,18vw,20rem)] text-center capitalize whitespace-nowrap">
                        BOOSTING IMMUNITY
                    </h1>
                    <img src="arrow.svg" alt="arrow" className='lg:w-24 md:w-18 w-10 text-[#CAF588]' />
                    <h1 className="lexend font-bold text-[clamp(4rem,18vw,20rem)] text-center capitalize whitespace-nowrap">
                        BOOSTING IMMUNITY
                    </h1>
                    <img src="arrow.svg" alt="arrow" className='lg:w-24 md:w-18 w-10 text-[#CAF588]' />
                    <h1 className="lexend font-bold text-[clamp(4rem,18vw,20rem)] text-center capitalize whitespace-nowrap">
                        BOOSTING IMMUNITY
                    </h1>
                </div>
            </div>
            <div className=" z-20 scroll-row scroll-right">
                <div className="scroll-content flex flex-row items-center gap-5 leading-[0.8]">
                    <h1 className="lexend font-bold text-[clamp(4rem,20vw,20rem)] text-center capitalize whitespace-nowrap">
                        INCREASING ENDURANCE
                    </h1>
                    <img src="arrow.svg" alt="arrow" className='lg:w-24 md:w-18 w-10 text-[#CAF588]' />
                    <h1 className="lexend font-bold text-[clamp(4rem,20vw,20rem)] text-center capitalize whitespace-nowrap">
                        INCREASING ENDURANCE
                    </h1>
                    <img src="arrow.svg" alt="arrow" className='lg:w-24 md:w-18 w-10 text-[#CAF588]' />
                    <h1 className="lexend font-bold text-[clamp(4rem,20vw,20rem)] text-center capitalize whitespace-nowrap">
                        INCREASING ENDURANCE
                    </h1>
                    <img src="arrow.svg" alt="arrow" className='lg:w-24 md:w-18 w-10 text-[#CAF588]' />
                    <h1 className="lexend font-bold text-[clamp(4rem,20vw,20rem)] text-center capitalize whitespace-nowrap">
                        INCREASING ENDURANCE
                    </h1>
                </div>
            </div>
 
            <img src="/heroimg.png" alt="" className="absolute h-[100dvh] -rotate-20 z-15" id='heroimg' />

        </div>
    )
}

export default Hero
