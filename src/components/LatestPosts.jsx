import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuMapPin } from "react-icons/lu";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
// import AOS from 'aos';
// import 'aos/dist/aos.css';

const LastestPosts = () => {
  const [latest, setLatest] = useState([]);
  
  useEffect(() => {
  fetch("/data/posts.json")
    .then((res) => res.json())
    .then((data) => {
      const sorted = [...data].sort((a, b) => new Date(b.date) - new Date(a.date));
      setLatest(sorted.slice(0, 6));
    });
}, []);

  return (
    <section className=" border-b-3 border-[#D4A373] py-10 px-2" id="location">
      <div>
        {latest.length > 0 && (
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            
             // ✅ enable loop only when more than 3
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 } 
            }}
            
          >
            {latest.map((post,index) => (
              <SwiperSlide key={post.id}>
                <Link
            key={post.id}
            to={`/post/${post.slug}`}
            className="group overflow-hidden shadow transition"
            data-aos="fade-up"
            data-aos-delay={index * 100} // staggered delay for smooth animation
          >
                   
                  <img
                    src={post.cover}
                    alt={post.title}
                    className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                    loading="lazy"
                  />
                  <div className="p-4 ">
                    <div className="text-gray-500 ">{new Date(post.date).toLocaleDateString()}</div>
                    <h3 className="text-xl font-semibold  font-bold text-gray-800">
                      {post.title}
                    </h3>
                    <p className="text-xl mb-3">{post.excerpt}</p>
                  </div>
               </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default  LastestPosts;
