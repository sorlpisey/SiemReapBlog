import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Feature() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Fetch featured posts
    fetch("/data/posts.json")
      .then((r) => r.json())
      .then((data) => {
        const feature = data.filter((f) => f.isfeatured === "yes");
        // newest first
        feature.sort((a, b) => new Date(b.date) - new Date(a.date));
        setPosts(feature);
      })
      .catch(console.error);

    // Initialize AOS animation
    AOS.init({
      duration: 1000, // animation duration
      once: true, // animate only once when in view
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <div className="py-5 px-4">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <Link
            key={post.id}
            to={`/post/${post.slug}`}
            className="group overflow-hidden shadow transition"
            data-aos="fade-up"
            data-aos-delay={index * 100} // staggered delay for smooth animation
          >
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={post.cover}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition"
                loading="lazy"
              />
            </div>
            <div className="p-4">
              <div className="text-sm text-gray-500">
                {new Date(post.date).toLocaleDateString()}
              </div>
              <h2 className="text-2xl font-semibold mt-1">{post.title}</h2>
              <p className="text-gray-600 mt-1 text-xl">{post.excerpt}</p>
              {/* <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-rose-100 px-2 py-1 rounded-xl"
                  >
                    #{t}
                  </span>
                ))}
              </div> */}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
