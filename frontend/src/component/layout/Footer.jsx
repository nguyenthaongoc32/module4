import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaPaypal,FaCcMastercard,FaBitcoin, FaCreditCard  } from "react-icons/fa";

const Footer = () => {
  return (
<footer className="w-full bg-[#0b1023] text-white py-16">
  <div className="w-full px-10 grid grid-cols-1 md:grid-cols-5 gap-16">
    <div>
      <h2 className="text-xl font-bold mb-8">Crypto Planet</h2>
    </div>
    <div>
      <h3 className="font-semibold text-lg mb-4">Exchange</h3>
      <ul className="space-y-2 text-sm text-gray-300">
        <li>Exchange Home</li>
        <li>Margin Trading</li>
        <li>Derivatives Trading</li>
        <li>Supercharger</li>
      </ul>
    </div>

    <div>
      <h3 className="font-semibold text-lg mb-4">Support</h3>
      <ul className="space-y-2 text-sm text-gray-300">
        <li>Request Form</li>
        <li>Contact Support</li>
        <li>FAQ</li>
        <li>Security</li>
      </ul>
    </div>

    <div>
      <h3 className="font-semibold text-lg mb-4">Company</h3>
      <ul className="space-y-2 text-sm text-gray-300">
        <li>About Us</li>
        <li>Careers</li>
        <li>News</li>
        <li>Community</li>
        <li>Announcements</li>
      </ul>
    </div>

    <div>
      <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
      <div className="flex">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-3 py-2 rounded-l-lg bg-[#11162e] border border-gray-600 text-sm"
        />
        <button className="px-5 bg-blue-600 rounded-r-lg text-sm">
          Send
        </button>
      </div>

      <p className="text-gray-400 text-sm mt-4">
        We accept following payment systems
      </p>

      <div className="flex items-center gap-3 mt-3">
        <div className="h-10 w-16 bg-[#11162e] rounded flex items-center justify-center">
          <FaPaypal size={28} />
        </div>
        <div className="h-10 w-10 bg-[#11162e] rounded flex items-center justify-center">
        <FaCcMastercard size={28} />
        </div>
        <div className="h-10 w-10 bg-[#11162e] rounded flex items-center justify-center" >
        <FaBitcoin size={28} />
        </div>
        <div className="h-10 w-10 bg-[#11162e] rounded flex items-center justify-center ">
        <FaCreditCard size={28} />

        </div>
      </div>
    </div>

  </div>

  <div className="border-t border-gray-700 mt-10 pt-6 w-full">
    <div className="w-full flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 px-10">

      <p>© 2025 dynamic. All rights reserved</p>

      <div className="flex gap-6 my-4 md:my-0">
        <span>Privacy</span>
        <span>Terms</span>
        <span>Sitemap</span>
      </div>

      <div className="flex gap-4 text-lg">
        <FaFacebookF />
        <FaInstagram />
        <FaTwitter />
        <FaYoutube />
        <FaLinkedinIn />
      </div>

    </div>
  </div>

</footer>


  );
};

export default Footer;
