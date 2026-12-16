"use client";

import ContactForm from "./contact-form";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";

export default function ContactPage() {
  return (
    <div className="min-h-screen  text-white px-6 md:px-16 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start border-b border-gray-700 pb-12">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-[#00E6E6] to-[#00E6E6] bg-clip-text text-transparent">
            Contact Us 
          </h2>
          <p className="text-gray-300 mb-6">
            At <span className="font-semibold text-white">Blue Pearl</span>, we
            believe that learning about Earth and space should feel exciting,
            interactive, and meaningful. If you have questions, ideas, or simply
            want to share feedback, we’d love to hear from you.
          </p>

          <div className="space-y-4">
            <p className="flex items-center gap-2">
              <MdEmail className="text-[#00E6E6] text-xl" />{" "}
              <span className="font-semibold">support@bluepearl.com</span>
            </p>
            <p className="flex items-center gap-2">
              <MdLocationOn className="text-[#00E6E6] text-xl" />{" "}
              <span className="font-semibold">Karachi, Pakistan</span>
            </p>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">
              💡 Collaborations & Ideas
            </h3>
            <p className="text-gray-300">
              We’re always open to collaboration with passionate learners,
              educators, and explorers. If you’ve got an idea, don’t hesitate to
              reach out—we might just bring it to life together!
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-8 text-2xl">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00E6E6] transition transform hover:scale-110"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00E6E6] transition transform hover:scale-110"
            >
              <FaGithub />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00E6E6] transition transform hover:scale-110"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right Column - Form */}
        <ContactForm />
      </div>
    </div>
  );
}
