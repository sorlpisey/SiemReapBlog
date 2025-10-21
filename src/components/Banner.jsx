const Banner = () => {
  return (
    <div className="px-4">
     <div
          className="relative w-full h-120  bg-cover bg-center bg-no-repeat bg-fixed align-content-center "
          style={{ backgroundImage: "url('/images/banner5.jpg')" }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 "></div>

            {/* Text Content */}
            <div className="relative  p-5 md:p-20 text-white ">
              <div className="text-sm md:text-lg leading-relaxed" >
                <h1 className="md:text-4xl text-3xl  text-center py-3 font-bold mb-5 " data-aos="fade-up"data-aos-anchor-placement="center-center">Thing to do in SiemReap</h1>
                <p className=" text-center" data-aos="fade-up">
                Siem Reap, once a tranquil rural area, has transformed into Cambodia’s second-largest urban center and a major tourist destination. 
                This bustling city attracts millions of travelers each year, eager to explore the wonders of the Angkor Archaeological Park, the country’s premier attraction.
                In this post, we’ll uncover the top 12 things to do in Siem Reap, including temples and other attractions, to ensure your journey is not just a visit but a memory to treasure.
                </p>
              </div>
            </div>
          </div>
          </div>
  );
}
export default Banner;