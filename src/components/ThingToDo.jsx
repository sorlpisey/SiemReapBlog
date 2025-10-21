import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
export default function ThingToDo() {
  useEffect(()=>{
     AOS.init({
          duration: 1000, // animation duration
          once: true, // animate only once when in view
          easing: "ease-out-cubic",
        });

  },[]);
  
  const unescoSites = [
    {
      name: "Angkor Wat",
      image: "/images/angkorwat.jpg",
      description: "The largest religious monument in the world, famous for its iconic towers and sunrise views."
    },
    {
      name: "Bayon Temple",
      image: "/images/Bayon.jpg",
      description: "Known for its giant stone faces smiling in all directions."
    },
    {
      name: "Ta Prohm",
      image: "/images/Taprom.jpg",
      description: "The Tomb Raider temple with trees growing through the ruins."
    },
    {
      name: "Banteay Srei",
      image: "/images/BanteaySrei.jpg",
      description: "Called the Citadel of Women, famous for its pink sandstone carvings."
    },
    {
      name: "Preah Khan",
      image: "/images/PreahKhan.jpg",
      description: "A peaceful temple complex surrounded by jungle."
    },
    {
      name: "Phnom Bakheng",
      image: "/images/PhnomBakhen.jpg",
      description: "A hilltop temple with a panoramic sunset view of Angkor Wat."
    },
    {
      name: "Ta Prohm",
      image: "/images/banner2.jpg",
      description: "The Tomb Raider temple with trees growing through the ruins."
    },
    {
      name: "Banteay Srei",
      image: "/images/banner4.jpg",
      description: "Called the Citadel of Women, famous for its pink sandstone carvings."
    },
    
    
  ];
  

  return (
    <section className="mt-8 bg-gray-80">
      <div className=" px-4">
        <div className="grid md:grid-cols-4 gap-6 ">
          {unescoSites.map((site, index) => (
            <div key={index} className=" overflow-hidden" data-aos="zoom-in" data-aos-delay={index * 100}>
              <img src={site.image} alt={site.name} className="w-full h-65 object-cover" />
              <div className="py-4 px-1">
                <h3 className="text-xl font-semibold">{site.name}</h3>
                <p className="text-gray-600 mt-2">{site.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
