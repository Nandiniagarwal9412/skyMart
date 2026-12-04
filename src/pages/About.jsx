
import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-white">

      {/* About Hero */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          About SkyMart
        </h1>

        <p className="mt-5 text-blue-100 text-lg max-w-2xl mx-auto">
          Making online shopping simple, convenient and enjoyable
          for everyone.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-widest">
              Who We Are
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-3">
              Your Everyday Shopping Destination
            </h2>

            <p className="text-gray-600 leading-relaxed mt-6">
              SkyMart is an online shopping platform designed to make
              discovering and shopping for products easier.
              We bring different product categories together in
              one convenient place.
            </p>

            <p className="text-gray-600 leading-relaxed mt-4">
              From electronics and fashion to jewellery and everyday
              essentials, our goal is to provide a smooth shopping
              experience for everyone.
            </p>

            <Link
              to="/products"
              className="inline-block mt-8 bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Explore Products
            </Link>
          </div>

          <div className="bg-blue-50 rounded-2xl p-12 text-center">
            <div className="text-8xl">🛍️</div>
            <h3 className="text-2xl font-bold mt-6 text-gray-900">
              Shop Smarter. Live Better.
            </h3>
            <p className="text-gray-500 mt-3">
              Everything you love, all in one place.
            </p>
          </div>

        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose SkyMart?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {[
              {
                icon: '✨',
                title: 'Quality Products',
                description: 'Explore products across multiple categories.'
              },
              {
                icon: '💻',
                title: 'Easy Shopping',
                description: 'Enjoy a simple and convenient browsing experience.'
              },
              {
                icon: '❤️',
                title: 'Customer First',
                description: 'We focus on making shopping enjoyable.'
              }
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white p-8 rounded-xl text-center shadow-sm"
              >
                <div className="text-4xl">{item.icon}</div>
                <h3 className="text-xl font-bold mt-4">
                  {item.title}
                </h3>
                <p className="text-gray-500 mt-3">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
