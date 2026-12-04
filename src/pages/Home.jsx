
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProducts = async () => {
    try {
      const res = await axios.get('https://fakestoreapi.com/products');
      setProducts(res.data);
    } catch (error) {
      console.log('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white px-8 py-20 md:py-28">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

          <div className="max-w-xl">
            <p className="uppercase tracking-widest text-blue-200 font-semibold mb-4">
              Welcome to SkyMart
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Shop Smarter.
              <br />
              Live Better.
            </h1>

            <p className="text-blue-100 mt-6 text-lg">
              Discover amazing products at incredible prices.
              Your everyday shopping destination starts here.
            </p>

            <Link
              to="/products"
              className="inline-block mt-8 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Shop Now →
            </Link>
          </div>

          <div className="text-9xl hidden md:block">
            🛍️
          </div>

        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {[
            { name: "Men's Clothing", icon: '👔' },
            { name: "Women's Clothing", icon: '👗' },
            { name: 'Electronics', icon: '💻' },
            { name: 'Jewellery', icon: '💍' }
          ].map((category) => (
            <Link
              to="/products"
              key={category.name}
              className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
            >
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="font-semibold text-gray-800">
                {category.name}
              </h3>
            </Link>
          ))}

        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-10 pb-20">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Products
            </h2>
            <p className="text-gray-500 mt-2">
              Handpicked products just for you.
            </p>
          </div>

          <Link
            to="/products"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All →
          </Link>
        </div>

        {loading ? (
          <p className="text-center py-10">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </section>

    </div>
  );
};

export default Home;
