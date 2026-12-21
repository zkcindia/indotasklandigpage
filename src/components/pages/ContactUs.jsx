import React, { useState } from "react";
import axios from "axios";
import {
  FaEnvelope,
  FaUser,
  FaPhoneAlt,
  FaCommentAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;
    const payload = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value.trim()])
    );
    if (!payload.name || !payload.message || !payload.email) {
      alert("Enter your name, email and message.");
      return;
    }
    if (!/^\+?[0-9(). -]+$/.test(payload.phone) || !/^[0-9]{7,15}$/.test(payload.phone.replace(/\D/g, ""))) {
      alert("Enter a phone number with 7 to 15 digits, including any country code.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://indotaskbg.indotask.com/superadmin/contact/",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert(
        response.data?.message || "Message sent successfully!"
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {


      alert(
        error.response?.data?.message ||
          "Failed to send message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">

      {/* Header */}
      <div className="relative bg-gradient-to-br from-white via-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">

          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />

            <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">
              Contact Us
            </span>

            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Let's Connect &{" "}
            <span className="text-emerald-600">
              Build Something Great
            </span>
          </h1>

          <p className="mt-3 text-sm md:text-base text-gray-600">
            We're here to support your journey with IndoTask.
          </p>

        </div>
      </div>


      {/* Contact */}
      <div className="bg-emerald-50 py-10 px-4">

        <div
          className="
            max-w-4xl mx-auto
            bg-white
            border border-gray-200
            rounded-2xl
            shadow-sm
            p-6 md:p-8
            flex flex-col md:flex-row
          "
        >

          {/* Left - Email */}
          <div className="md:w-[38%] flex flex-col justify-center items-center md:items-start text-center md:text-left md:pr-6">

            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-xl font-bold text-gray-900 ms-2">
                Email Support :
              </h2>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed ms-2">
              Need assistance?
              <br />
              Our team is ready to help you...
            </p>

            <a
              href="mailto:support@indotask.com"
              className="
                mt-4 ms-2
                inline-flex items-center gap-2
                text-xl font-semibold
                text-emerald-700
                hover:text-emerald-800
              "
            >
              <FaEnvelope className="text-xl" />
              support@indotask.com
            </a>

          </div>


          {/* Center Border */}
          <div className="hidden md:block w-px bg-gray-200" />


          {/* Right - Form */}
          <div className="md:w-[62%] md:pl-8 mt-8 md:mt-0">

            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Send Us a Message
            </h2>

            <p className="text-xs text-gray-500 mb-5">
              Fill out the form and we'll get back to you.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold text-gray-700">
                    Name
                  </label>

                  <div className="relative mt-1.5">

                    <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />

                    <input
                      type="text"
                      id="contact-name" name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="
                        w-full
                        pl-9 pr-3 py-2.5
                        text-sm
                        bg-gray-50
                        border border-gray-200
                        rounded-lg
                        outline-none
                        focus:bg-white
                        focus:border-emerald-500
                      "
                    />

                  </div>
                </div>


                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="text-xs font-semibold text-gray-700">
                    Email
                  </label>

                  <div className="relative mt-1.5">

                    <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />

                    <input
                      type="email"
                      id="contact-email" name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      required
                      className="
                        w-full
                        pl-9 pr-3 py-2.5
                        text-sm
                        bg-gray-50
                        border border-gray-200
                        rounded-lg
                        outline-none
                        focus:bg-white
                        focus:border-emerald-500
                      "
                    />

                  </div>
                </div>

              </div>


              {/* Phone */}
              <div>
                <label htmlFor="contact-phone" className="text-xs font-semibold text-gray-700">
                  Phone Number
                </label>

                <div className="relative mt-1.5">

                  <FaPhoneAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />

                  <input
                    type="tel"
                    id="contact-phone" name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    required
                    className="
                      w-full
                      pl-9 pr-3 py-2.5
                      text-sm
                      bg-gray-50
                      border border-gray-200
                      rounded-lg
                      outline-none
                      focus:bg-white
                      focus:border-emerald-500
                    "
                  />

                </div>
              </div>


              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="text-xs font-semibold text-gray-700">
                  Message
                </label>

                <div className="relative mt-1.5">

                  <FaCommentAlt className="absolute left-3 top-3 text-gray-400 text-xs" />

                  <textarea
                    id="contact-message" name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Write your message..."
                    required
                    className="
                      w-full
                      pl-9 pr-3 py-2.5
                      text-sm
                      bg-gray-50
                      border border-gray-200
                      rounded-lg
                      outline-none
                      resize-none
                      focus:bg-white
                      focus:border-emerald-500
                    "
                  />

                </div>
              </div>


              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="
                  w-full
                  flex items-center justify-center gap-2
                  py-2.5
                  rounded-lg
                  bg-emerald-600
                  hover:bg-emerald-700
                  disabled:bg-emerald-400
                  text-white
                  text-sm font-semibold
                  transition
                "
              >
                <FaPaperPlane className="text-xs" />

                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>

          </div>

        </div>
      </div>

    </div>
  );
}