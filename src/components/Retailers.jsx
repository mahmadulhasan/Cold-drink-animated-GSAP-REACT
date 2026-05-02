import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

gsap.registerPlugin(ScrollTrigger)

const Retailers = () => {

    useGSAP(()=>{
        gsap.to('#scroll1',{
            y: '-50vh',
            ease:'none',
            scrollTrigger:{
                trigger:'#retailers',
                start:'top bottom',
                end:'bottom top',
                scrub:true,

            }
        })
        gsap.to('#scroll2',{
            y: '50vh',
            ease:'none',
            scrollTrigger:{
                trigger:'#retailers',
                start:'top bottom',
                end:'bottom top',
                scrub:true,
                
            }
        })
    })


  return (
    <div id='retailers' className='w-full md:p-10 p-5'>
        <div className="flex  flex-col lg:flex-row gap-10 p-10 rounded-4xl shadow-[0px_1px_15px_5px_rgba(34,34,34,0.2)] w-full">
            <div className="flex flex-col gap-10 lg:w-1/2 w-full lg:h-[50vh] items-start justify-between">
                <h1 className="lexend font-bold text-[clamp(1.5rem,6vw,10rem)] leading-tight">OUR RETAILERS</h1>
                <button className='w-fit lexend bg-[#CAF588]/80 text-[#222222] text-[clamp(1rem,2vw,2rem)] font-[900] py-2 px-10 rounded-full hover:bg-[#CAF588] transition duration-300'>SHOP NOW</button>
            </div>
            <div className="flex flex-row gap-2 lg:w-1/2 w-full h-[50vh] overflow-hidden p-4">
                <div id='scroll1' className="flex flex-col gap-2 w-1/2 items-center justify-center">
                    <img src="/company1.svg" alt="Company 1" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company2.svg" alt="Company 2" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company3.png" alt="Company 3" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company4.svg" alt="Company 4" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company1.svg" alt="Company 1" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company2.svg" alt="Company 2" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company3.png" alt="Company 3" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company4.svg" alt="Company 4" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                </div>
                <div id='scroll2' className="flex flex-col gap-2 w-1/2 items-center justify-center">
                    <img src="/company1.svg" alt="Company 1" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company2.svg" alt="Company 2" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company3.png" alt="Company 3" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company4.svg" alt="Company 4" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company1.svg" alt="Company 1" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company2.svg" alt="Company 2" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company3.png" alt="Company 3" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                    <img src="/company4.svg" alt="Company 4" className="w-full h-[16vh] shadow-[0px_1px_15px_2px_rgba(34,34,34,0.2)] p-10 rounded-2xl" />
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Retailers
