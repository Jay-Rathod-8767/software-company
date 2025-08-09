import React from "react";

const testimonials = [
  {
    name: "Ravi Sharma",
    title: "CEO, FinServe",
    feedback:
      "JayTech built our banking portal in record time with outstanding quality. We highly recommend them!",
  },
  {
    name: "Sneha Patel",
    title: "Founder, ShopEase",
    feedback:
      "Our e-commerce store looks stunning and performs flawlessly. Great attention to detail!",
  },
  {
    name: "Vikram Desai",
    title: "CTO, TravelScape",
    feedback:
      "They delivered a custom booking platform that exceeded our expectations. Reliable and fast!",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-gray-100 py-16 px-6 md:px-20 lg:px-32" id="Testimonials">
      <h2 className="text-3xl font-bold text-center mb-12">What Our <span className="text-amber-500" >Clients Say</span>  </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <p className="text-gray-700 italic mb-4">"{t.feedback}"</p>
            <hr className="mb-4" />
            <h4 className="font-bold text-lg">{t.name}</h4>
            <span className="text-sm text-gray-500">{t.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
