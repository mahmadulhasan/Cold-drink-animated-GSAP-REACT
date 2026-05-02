import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React from 'react'

gsap.registerPlugin(ScrollTrigger)

const Video = () => {

    const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

    React.useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
    }, []);

    useGSAP(() => {

        !isMobile && gsap.to('#video', {
            clipPath: "circle(100% at 50% 50%)",
            ease: 'none',
            scrollTrigger: {
                trigger: '#videosec',
                start: 'top top',
                end: '+=200 top',
                scrub: true,
                pin: true,
            }
        })
    })

    return (
        <div id='videosec' className='w-full relative flex items-center justify-center overflow-hidden mb-[20vh]'>

            <div id='video' className='w-full h-screen'
                style={{
                    clipPath: isMobile
                        ? "circle(100% at 50% 50%)"
                        : "circle(6% at 50% 50%)",
                }}
            >

                <video src="/pin-video.mp4" autoPlay loop muted className='w-full h-full object-cover' />
            </div>



            <img src="/play.svg" alt="" className="absolute z-15 w-16 h-16" />
            <img src="/circle-text.svg" alt="" className="absolute bg-white/10 rounded-full p-3 z-10  w-46 h-46 animate-spin [animation-duration:10s]"  />

        </div>
    )
}

export default Video
