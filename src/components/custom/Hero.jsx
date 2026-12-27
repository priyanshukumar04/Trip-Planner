import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';

function Hero() {
    const images = [
      "/img1.jpg",
      "/img2.jpg",
      "/img3.jpg",
      "/img4.jpg"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000); 
        return () => clearInterval(timer);
    }, []);

    console.log("Current image path:",images[currentIndex]);

    return (
        <div 
            className='flex flex-col items-center justify-center w-full min-h-screen transition-all duration-1000 ease-in-out'
            style={{ 
                // Background properties ko ek saath set kiya fix karne ke liye
               backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("${images[currentIndex]}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                imageRendering: 'auto'
            }}
        >
            <div className='flex flex-col items-center mx-10 md:mx-55 text-center -mt-20'>
                <h1 className='font-bold text-[50px] mb-5'>
                    <span className='text-[#f56551]'>Plan Your Dream Trip in Seconds, Not Hours</span>
                </h1>
                
                <p className='text-xl mb-5 mt-3 text-black-200 max-w-3xl text-[#FFFFFF] '>
                    Stop scrolling through endless blogs and reviews. Our AI creates personalized itineraries based on your interests, budget, and travel style.
                </p>
                
                <Link to={'/create-trip'}>
                <button className='px-8 py-4 bg-[#f56551] text-white mt-5  rounded-full hover:bg-gray-500 hover:scale-105 transition-all font-bold text-lg shadow-lg'>
                    Get Started, It's Free
                </button>
                </Link>
            </div>
        </div>
    )
}

export default Hero
