import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MessageCircle } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    fullName: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    setFormData({ subject: "", message: "", fullName: "", email: "" });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-blue-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left side - Contact Info */}
            <div>
              <div className="bg-secondary text-white p-8 rounded-lg">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Contact Us</h3>
                </div>

                <p className="mb-8">
                  Have a question or need assistance? We are here to help.
                </p>

                <div className="space-y-6 mb-12">
                  <div>
                    <h4 className="font-semibold mb-2">Contact us</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <MessageCircle size={18} />
                      <a
                        href="mailto:emailaddress@email.com"
                        className="hover:text-accent transition"
                      >
                        emailaddress@email.com
                      </a>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Phone size={18} />
                      <a
                        href="tel:+2340123456789"
                        className="hover:text-accent transition"
                      >
                        +234 012 345 6789
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle size={18} />
                      <a
                        href="tel:+2340123456789"
                        className="hover:text-accent transition"
                      >
                        +234 012 345 6789
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-8">
                  <h4 className="font-semibold mb-4">Follow us</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-center bg-white/10 rounded-lg p-3 hover:bg-white/20 transition cursor-pointer">
                      <a href="#" className="text-center">
                        @meadhut
                      </a>
                    </div>
                    <div className="flex items-center justify-center bg-white/10 rounded-lg p-3 hover:bg-white/20 transition cursor-pointer">
                      <a href="#" className="text-center">
                        @meadhut
                      </a>
                    </div>
                    <div className="flex items-center justify-center bg-white/10 rounded-lg p-3 hover:bg-white/20 transition cursor-pointer">
                      <a href="#" className="text-center">
                        @meadhut
                      </a>
                    </div>
                    <div className="flex items-center justify-center bg-white/10 rounded-lg p-3 hover:bg-white/20 transition cursor-pointer">
                      <a href="#" className="text-center">
                        @meadhut
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-8 text-center">
                  <h4 className="font-semibold mb-4">Need Quick Help?</h4>
                  <p className="text-sm mb-4">
                    Find instant answers to common questions on our FAQ page.
                  </p>
                  <Link
                    to="/faq"
                    className="px-6 py-2 bg-white text-secondary font-semibold rounded-lg hover:bg-gray-100 transition"
                  >
                    Visit FAQ
                  </Link>
                </div>
              </div>
            </div>

            {/* Right side - Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-2">Send us a message</h2>
              <p className="text-gray-600 mb-8">
                Complete the form below and our team will respond as soon as
                possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is your message about?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here"
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your name here"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address here"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                >
                  Send message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
