import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const Hero = () =>{
    const slides = [
        {
        id: 1,
        image:"/images/hero.jpg",
        title: "Ancient Temples",
        subtitle: "Explore Bayon, Ta Prohm, and hidden ruins lost in the jungle",
        },
        {
        id: 2,
        image:"images/hero2.jpg",
        title: "Explore the Natural Wonders",
        subtitle: "Find hidden gems and dive into the beauty of nature",
        },
        {
        id: 3,
        image: "images/hero4.jpg",
        title: "Nightlife & Street Marketss",
        subtitle: "Enjoy Pub Street, night bazaars, and traditional Khmer shows",
        },

    ];
    const [current, setCurrent] = useState(0);
    useEffect(()=>{
       const interval = setInterval (()=>{
        nextSlide();
       },5000);
        return () => clearInterval(interval);
    },[]);
    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    return(
        <div className="relative w-full h-[85vh] overflow-hidden object-cover">
            {slides.map((slide, index) =>(
                <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 ' : 'opacity-0'
          }`} >
                    <img 
                        src={slide.image} 
                        alt={slide.title} 
                        className="w-full h-full object-cover"
                     />

                    <div className="absolute bg-black/35 flex items-center justify-center flex-col text-white inset-0">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                        <p className="text-lg md:text-2xl">{slide.subtitle}</p>
                    </div>

                </div>

            ))}
                
            {/* Arrows Design */}
            <button 
                onClick={prevSlide} 
                className="absolute left-6 top-1/2 text-white bg-black/40 p-3 -translate-y-1/2 rounded-full hover:bg-black/70"
            >
                <ChevronLeft  size={28}/>
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full text-white hover:bg-black/70"
            >
                <ChevronRight size={28} />
            </button>

             {/* Dots design */}
            <div className="absolute bottom-6 w-full flex justify-center gap-2">
            {slides.map((_, i) => (
            <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full ${
                current === i ? "bg-white" : "bg-gray-400"
                }`}
            />
            ))}
            </div>
        </div>
    )
}
export default Hero;