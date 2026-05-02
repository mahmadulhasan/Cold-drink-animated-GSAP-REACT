import React from 'react'

const Footer = () => {
    const nutrientLists = [
        { label: "Potassium", amount: "245mg" },
        { label: "Calcium", amount: "500mg" },
        { label: "Vitamin A", amount: "176mcg" },
        { label: "Vitamin D", amount: "5mcg" },
        { label: "Iron", amount: "1mg" },
    ];
    return (
        <div className=' w-full min-h-screen flex flex-col gap-10 p-10 items-center justify-between bg-gradient-to-t from-[#CAF588] to-[#ffffff] p-10'>


            <div className="w-full flex flex-col gap-1 items-center " >
                <img src="/canfooter.png" alt="" className="max-w-7xl" />
                <div className="nutrition-box px-10 w-full">
                    <div className="list-wrapper flex items-center justify-between">
                        {nutrientLists.map((nutrient, index) => (
                            <div key={index} className="relative flex-1 col-center ">
                                <div className='flex flex-col items-center justify-center'>
                                    <p className="md:text-lg font-paragraph">{nutrient.label}</p>
                                    <p className="font-paragraph text-sm mt-2">up to</p>
                                    <p className="text-2xl md:text-4xl tracking-tighter font-bold">
                                        {nutrient.amount}
                                    </p>
                                </div>

                                {index !== nutrientLists.length - 1 && (
                                    <div className="spacer-border" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-row gap-5 mt-40">
                <div className="bg-black/10 rounded-full p-2 flex items-center justify-center">
                    <img src="/insta.webp" alt="Instagram" className="w-8 h-8 " />
                </div>
                
                <div className="bg-black/10 rounded-full p-2 flex items-center justify-center">
                    <img src="/twitter.png" alt="Twitter" className="w-8 h-8 " />
                </div>
                <div className="bg-black/10 rounded-full p-2 flex items-center justify-center">
                    <img src="/facebook.webp" alt="Facebook" className="w-8 h-8 " />
                </div>
            </div>

            <div className=" md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between  md:text-lg font-bold text-[#865720]">
                <div className="flex items-center md:gap-16 gap-5">
                    
                    <div>
                        <p>Chug Club</p>
                        <p>Student Marketing</p>
                        <p>Dairy Dealers</p>
                    </div>
                    <div>
                        <p>Company</p>
                        <p>Contacts</p>
                        <p>Tasty Talk</p>
                    </div>
                </div>
            </div>


            <img src="/name.png" alt="" className="w-full" />

        </div>
    )
}

export default Footer
