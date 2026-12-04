
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const DetailCard = ({ product }) => {
  const { addToCart } = useCart();

  if (!product) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">

        <div className="flex gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-blue-600">Products</Link>
          <span>/</span>
          <span>Details</span>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

          <div className="bg-gray-50 flex items-center justify-center p-10">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-80 md:h-96 object-contain"
            />
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center">

            <p className="text-sm uppercase text-blue-600 font-semibold">
              {product.category}
            </p>

            <h1 className="text-3xl font-bold text-gray-900 mt-4">
              {product.title}
            </h1>

            <div className="mt-5">
              <span className="text-yellow-500">★</span>
              {product.rating?.rate ?? 'N/A'}
              <span className="text-gray-500 text-sm ml-2">
                ({product.rating?.count ?? 0} reviews)
              </span>
            </div>

            <h2 className="text-3xl font-bold mt-7">
              ${product.price?.toFixed(2)}
            </h2>

            <p className="text-green-600 text-sm mt-2">
              In Stock
            </p>

            <hr className="my-7" />

            <h3 className="font-semibold text-lg mb-3">
              Product Description
            </h3>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700"
              >
                Add to Cart
              </button>

              <Link
                to="/products"
                className="flex-1 text-center border border-gray-300 py-3 px-6 rounded-lg hover:bg-gray-100"
              >
                Continue Shopping
              </Link>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCard;
