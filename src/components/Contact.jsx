import React from "react";

const Contact = () => {
  return (
    <div id="ContactUs" className="w-full px-6 md:px-20 py-16 bg-white text-gray-800">
      <h2 className="text-4xl font-bold text-center mb-12">
        Contact <span className="text-amber-500">Us</span>
      </h2>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Contact Form */}
        <form className="w-full md:w-2/3 space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-md transition duration-300"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="w-full md:w-1/3 space-y-6 text-center md:text-left">
          <div>
            <h3 className="text-xl font-semibold mb-2">Office Address</h3>
            <p>123 Tech Park Road,</p>
            <p>Mumbai, India</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p>support@jaytech.com</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p>+91 87674 471XX</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
