const Banner2 = () => {
  return (
   <div className="px-4">
    <div className="relative w-full h-130 bg-cover bg-center" 
     style={{ backgroundImage: "url('/images/banner4.jpg')" }}>

  {/* Overlay for better text visibility */}
  <div className="absolute inset-0 bg-black/15"></div>

  {/* Content */}
  <div className="relative h-full flex flex-col items-center justify-center text-center text-white">
    <h2 className="text-3xl md:text-4xl font-bold" data-aos="fade-up"
     data-aos-anchor-placement="top-bottom">Siem Reap Travel Guide</h2>
    <p className="text-sm md:text-lg mt-2" data-aos="fade-up-right">Culture • History • Temples • lifeStyle</p>
  </div>
</div>
</div>

  );
}
export default Banner2;