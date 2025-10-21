import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PostPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("/data/posts.json")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-5 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Travel Blog</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.id}
            to={`/post/${post.slug}`}
            className="group overflow-hidden shadow-lg rounded-lg transition hover:shadow-xl"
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
              <div className="text-xs text-gray-500">
                {new Date(post.date).toLocaleDateString()}
              </div>
              <h2 className="text-lg font-semibold mt-1">{post.title}</h2>
              <p className="text-gray-600 mt-1 line-clamp-2">{post.excerpt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-rose-100 px-2 py-1 rounded-xl"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
