import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch("/data/posts.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.slug === slug);
        setPost(found);
      })
      .catch(console.error);
  }, [slug]);

  if (!post) return <p className="p-5">Loading...</p>;

  return (
    <div className="container mx-auto mt-20 ">
      <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
      <div className="text-gray-500 mb-3">{new Date(post.date).toLocaleDateString()}</div>
      <p className="text-xl mb-3">{post.excerpt}</p>
     

      {/* Custom image layout: left big, right two stacked */}
      {post.images.length >= 3 && (
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {/* Left big image */}
          <div className="md:col-span-2 row-span-2">
            <img
              src={post.images[0]}
              alt={`${post.title}-1`}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Right top */}
          <div>
            <img
              src={post.images[1]}
              alt={`${post.title}-2`}
              className="w-full h-full object-cover rounded-lg mb-4"
            />
          </div>

          {/* Right bottom */}
          <div>
            <img
              src={post.images[2]}
              alt={`${post.title}-3`}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Fallback: if less than 3 images, display normal grid */}
      {post.images.length < 3 && (
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {post.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${post.title}-${index}`}
              className="w-full h-80 object-cover rounded-lg"
            />
          ))}
        </div>
      )}

      {/* Content */}
      <div className="md:flex md:gap-6 mb-6">
        <div className="md:w-4/4 w-full pr-4">
            <div className="text-gray-500 mb-6">{new Date(post.date).toLocaleDateString()}</div>
            {/* {post.content.map((para, index) => (
              <p key={index} className="mb-4 text-gray-700">{para}</p>
            ))} */}
            {/* <div className="text-gray-700 mb-6 ">{post.content}</div> */}
            {Array.isArray(post.content) ? (
              post.content.map((para, index) => (
                <p key={index} className="mb-4 text-gray-700 text-xl">{para}</p>
              ))
            ) : (
              <p className="mb-4 text-gray-700 text-xl">{post.content}</p>
            )}

            
        </div>
        
        <div className="w-full h-70 md:h-120">
            <iframe
                className="w-full h-64 md:h-96 border-0 rounded-lg"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={post.location}
            ></iframe>

            {/* <iframe src="width="800" height="600" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
          </div>
          
      </div>
      

      {/* Tags */}
      {/* <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="text-xs bg-rose-100 px-2 py-1 rounded-xl">
            #{tag}
          </span>
        ))}
      </div> */}
    </div>
  );
}
