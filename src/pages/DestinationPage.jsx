import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DestinationList() {
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("/data/posts.json")
      .then(res => res.json())
      .then(data => setDestinations(data));
  }, []);

  // Get unique categories from the data
  const categories = ["All", ...new Set(destinations.map(d => d.category))];

  // Filter destinations by search + category
  const filtered = destinations.filter(d => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || d.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-100 bg-cover bg-center" style={{ backgroundImage: "url('/images/bg.jpg')" }}>
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <h1 className="text-3xl md:text-5xl font-bold text-white">Destinations in Siem Reap</h1>

        </div>
      </div>

      {/* Search + Category Filter */}
      <div className="bg-[#F8F5F2] py-20">
      <div className="p-5 flex flex-col md:flex-row items-center justify-between container mx-auto  gap-4">
        <input
          type="text"
          placeholder="Search destinations..."
          className="border border-gray-200 p-2 w-full md:max-w-md rounded-lg"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          className="border border-gray-200 w-100 p-2 rounded-lg"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Destination Grid */}
      <div className="grid md:grid-cols-4 gap-6 p-5 container mx-auto">
        {filtered.map(dest => (
          <div key={dest.id} className="rounded-lg shadow hover:shadow-lg overflow-hidden">
            <img src={dest.cover} alt={dest.title} className="w-full h-64 object-cover" />
            <div className="p-4">
              <p className="text-xs text-gray-500 uppercase">{dest.category}</p>
              <p className="text-sm text-gray-700">{dest.date}</p>
              <h2 className="text-2xl font-semibold">{dest.title}</h2>
              <p className="text-gray-500 text-sm mt-2">{dest.excerpt}</p>
              <Link to={`/post/${dest.slug}`} className="inline-block mt-3 text-blue-600 font-medium hover:underline">View More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}
