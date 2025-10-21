// About.jsx
export default function About() {
  return (
    <div className="min-h-screen text-gray-800 ">
      {/* Hero Section */}
      <div
        className="relative h-[300px] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/map.jpg')" }}
      >
        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl text-white font-bold">About Us</h1>
            <p className="mt-4 text-lg md:text-xl text-white max-w-2xl mx-auto">
              We are passionate about sharing the beauty of Cambodia through stories,
              destinations, and experiences.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div >
        {/* Left Side - Image */}
       

        {/* Right Side - Text */}
        <div className="my-25 text-center">
          <h2 className="text-4xl font-semibold mb-6 text-yellow-800">Our Mission</h2>
          <p className="text-gray-600 text-2xl leading-relaxed max-w-7xl mx-auto">
            Our mission is to inspire travelers by showcasing authentic places,
            cultural heritage, and hidden gems. We aim to make discovering
            Cambodia easy and enjoyable for everyone. Through stories and visual
            experiences, we connect people with the heart of Cambodia.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          {/* Left - Text */}
          <div className="mb0">
            <h2 className="text-4xl font-semibold mb-6 text-yellow-800">Meet Our Team</h2>
            <p className="text-gray-600 text-2xl leading-relaxed mb-8">
              We are a small but passionate team of travel enthusiasts and developers
              working together to build a platform that highlights the true essence of
              Cambodia. Each member contributes unique skills to create beautiful
              digital experiences.
            </p>
          </div>

          {/* Right - Team Cards */}
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
            <div>
               <img src="/images/profile.jpg" alt="" />
               <h1 className="text-center mt-2 text-2xl text-gray-400">Laven Jen</h1>
            </div>
             <div>
               <img src="/images/profile2.jpg" alt="" />
               <h1 className="text-center mt-2 text-2xl text-gray-400">Sanata Lee</h1>
            </div>
             <div>
               <img src="/images/profile3.jpg" alt="" />
               <h1 className="text-center mt-2 text-2xl text-gray-400">Vann Vue</h1>
            </div>
          
          
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-yellow-700 text-white py-16 text-center">
        <h2 className="text-3xl font-bold">Want to know more?</h2>
        <p className="mt-2 text-lg">Check out our latest destinations and stories.</p>
        <button className="mt-6 px-6 py-3 bg-white text-yellow-800 font-semibold rounded-full shadow hover:bg-yellow-100 transition">
          Explore Now
        </button>
      </div>
    </div>
  );
}
