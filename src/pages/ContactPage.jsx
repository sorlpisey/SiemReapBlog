// Contact.jsx
export default function Contact() {
  return (
    <div className="min-h-screen  py-16 px-6 md:px-0 mt-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-indigo-600">Contact Us</h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Have a question or suggestion? We’d love to hear from you. Reach out to us anytime!
        </p>
      </div>

      {/* Contact Info + Form */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Contact Info */}
        <div className="bg-white ">
          <div className="">
            <iframe
              className="w-full h-130 border-0"
              loading="lazy"
              src="https://maps.google.com/maps?q=Phnom%20Penh&t=&z=13&ie=UTF8&iwloc=&output=embed"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow p-2">
          <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg" />
            <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg" />
            <textarea placeholder="Your Message" rows="5" className="w-full p-3 border rounded-lg"></textarea>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
