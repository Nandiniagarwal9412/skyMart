
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Sky<span className="text-blue-400">Mart</span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-400">
              Your one-stop destination for quality products.
              Shop smarter, discover more, and enjoy the best
              shopping experience with SkyMart.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-blue-400 transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>Help Center</li>
              <li>Shipping Information</li>
              <li>Return Policy</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Get In Touch
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>📧 support@skymart.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 India</li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-400 text-center">
            © {new Date().getFullYear()} SkyMart. All rights reserved.
          </p>

          <p className="text-sm text-gray-400">
            Made with ❤️ for a better shopping experience.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
