import { useEffect, useState } from "react";
import Feature from "../components/Feature";
import Banner2 from "../components/Banner2";
import LastestPosts from "../components/LatestPosts";
import Banner from "../components/Banner";
import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import AOS from "aos";
import 'aos/dist/aos.css';
import ThingToDo from "../components/ThingToDo";
const Home = ()=>{
    useEffect(() => {
      AOS.init({ duration: 1000, once: false });
    }, []);

    return(
        <div>
            <div> <Hero/></div>
            <div className="bg-map px-4 ">
                <div className="container mx-auto  ">
                    <h1 
                        className="flex items-center gap-3 mt-20 md:text-2xl text-xl font-bold text-[#333333]"  
                        data-aos="fade-right"
                        data-aos-offset="300"
                        data-aos-easing="ease-in-sine"
                    >
                    <span className="md:w-12 md:h-[3px] bg-[#E0A100] w-8 h-[2px] rounded"></span>
                    Siem Reap Province
                    </h1>
                    <p className="mt-5 text-lg grid "
                        data-aos="fade-left"
                        // data-aos-anchor="#example-anchor"
                        data-aos-offset="300"
                        data-aos-duration="2000"
                    > 
                        <span className="text-[#B23A48] text-2xl md:text-5xl font-monospace font-bold">Home of Angkor Wat</span> 
                        <span className="md:px-20 mt-3 md:w-200 ">
                            and rich Khmer heritage — explore temples, culture, and 
                            nature. Siem Reap is Cambodia’s most popular tourist destination,
                            known for its breathtakingtemples, vibrant culture, and beautiful natural scenery.
                        </span> 
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-1  gap-10  mt-25">
                        <div className=" w-full object-cover overflow-hidden" data-aos="zoom-in">
                            <img src="/images/map2.jpg" alt="" />
                        </div>
                        <div >
                            <div className=" text-black ">
                            <div className=" md:text-lg leading-relaxed" >
                                <h1 className="md:text-4xl text-3xl border-b-2 border-[#E0A100] py-2 font-bold mb-5" data-aos="fade-right">Krong SiemReap </h1>
                                <p className="text-xl" data-aos="fade-left">
                                    Siem Reap is a province of northwestern Cambodia. It borders the provinces of Oddar Meanchey to the north,
                                    Preah Vihear and Kampong Thom to the east, Battambang to the south, and Banteay Meanchey to the west. Its capital
                                    and largest city is Siem Reap.Tourism is the primary industry of Siem Reap, driven by the temples of Angkor.
                                    The city features a vibrant restaurant and bar scene, along with numerous yoga studios and meditation centers.
                                </p>
                                <p className="py-6 text-xl" data-aos="fade-left">
                                    Angkor Wat is a UNESCO World Heritage site and is considered by the Guinness Book of World Records to be the
                                    largest religious structure in the world. Pop. (2019) 225,607.Siem Reap is a vibrant blend of culture, history,
                                    and natural beauty, offering something for every traveller.Whether wandering through the ancient corridors of 
                                    Angkor Wat or diving into the lively local markets, this city promises an unforgettable experience. 
                                </p>
                                <p className="text-xl" data-aos="fade-left">
                                Besides Angkor Wat, Siem Reap city center offers travelers the vibrant everyday life of the locals 
                                the charm of the traditions, and a way of life that you should not miss.   
                                </p>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#F8F5F2]">
                <div className="mt-30 container mx-auto">
                    <div className="border-t-3  border-gray-300">
                        <div className="mt-25  mb-20">
                            <h1 className="flex items-center gap-3  md:text-2xl text-xl font-bold text-[#333333]" data-aos="fade-right">
                                <span className="md:w-12 md:h-[3px] bg-[#E0A100] w-8 h-[2px] rounded"></span>
                                Feature Destinations
                            </h1>
                            <div data-aos="fade-up" data-aos-duration="3000">

                            </div>
                            <Feature/>
                        </div>
                    </div>
                    <div> <Banner2/></div>
                    <div className="mt-25 mb-20" >
                        <h1 className="flex items-center gap-3  md:text-2xl text-xl font-bold text-[#333333]" data-aos="fade-right">
                        <span className="md:w-12 md:h-[3px] bg-[#E0A100] w-8 h-[2px] rounded"></span>
                        The Latest Posts
                        </h1>
                        <LastestPosts/>
                    </div>
                    <div><Banner/></div>
                    <div className="mt-25 py-20">
                        <h1 className="flex items-center gap-3  md:text-2xl text-xl font-bold text-[#333333]" data-aos="fade-right">
                            <span className="md:w-12 md:h-[3px] bg-[#E0A100] w-8 h-[2px] rounded"></span>
                            8 Things to do in Siem Reap
                        </h1>
                        <ThingToDo/>
                    </div>
                    <div className="mt-10 pb-20">
                        <h1 className="flex items-center gap-3  md:text-2xl text-xl font-bold text-[#333333]">
                            <span className="md:w-12 md:h-[3px] bg-[#E0A100] w-8 h-[2px] rounded"></span>
                            Where is Siem Reap?
                        </h1>
                        <div className="grid md:grid-cols-2 mt-5">
                            <div className=" overflow-hidden shadow-lg border border-gray-300">
                                <iframe
                                className="w-full h-120"
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="no-referrer-when-downgrade"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15751.813530250125!2d103.845674!3d13.3633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311017e29203eacf%3A0x8b2efeb9af89fb09!2sSiem%20Reap!5e0!3m2!1sen!2skh!4v1713770400000!5m2!1sen!2skh"
                                ></iframe>
                            </div>
                           <div className="bg-[#8B5E3C] text-white py-10 flex flex-col justify-center items-center text-center px-4">
                                <h1 className="text-2xl md:text-3xl font-bold mb-4">
                                    Not seeing something you are looking for?
                                </h1>
                                <Link
                                    to="/experiences" // replace with your actual route
                                    className="bg-white text-[#8B5E3C] px-6 py-2 rounded-full font-semibold hover:bg-[#f3ede7] transition"
                                >
                                    See all Siem Reap Experiences
                                </Link>
                            </div>

                        </div>
                    </div>
                    

                </div>
            </div>

        </div>
    )
}
export default Home;