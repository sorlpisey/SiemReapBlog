import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 ">
      <div className="container mx-auto px-5 py-10 grid md:grid-cols-4 gap-8">
        {/* About */}
        <div>
           <div className="flex ">
                <FaMapLocationDot  className="mt-1 text-5xl"/>
               <h1 className=" font-bold  text-lg">TRIP</h1>
            </div>
          <p className="text-gray-400">
            Explore the beauty of Cambodia and beyond. Discover hidden gems, historic temples, and travel tips for your next adventure.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-rose-400 transition">Home</a></li>
            <li><a href="/about" className="hover:text-rose-400 transition">About</a></li>
            <li><a href="/contact" className="hover:text-rose-400 transition">Contact</a></li>
            <li><a href="/posts" className="hover:text-rose-400 transition">Blog</a></li>
          </ul>
        </div>

        {/* Categories / Destinations */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Categories</h3>
          <ul className="space-y-2">
            <li><a href="/category/temples" className="hover:text-rose-400 transition">Temples</a></li>
            <li><a href="/category/nature" className="hover:text-rose-400 transition">Nature</a></li>
            <li><a href="/category/food" className="hover:text-rose-400 transition">Food & Culture</a></li>
            <li><a href="/category/adventure" className="hover:text-rose-400 transition">Adventure</a></li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-3 mb-4">
            <a href="#" className="hover:text-rose-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-rose-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-rose-400 transition"><FaInstagram /></a>
          </div>

          <h3 className="text-xl font-semibold text-white mb-2">Subscribe</h3>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 py-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Trip Blog. All rights reserved.
      </div>
    </footer>
  );
}
export default Footer;
