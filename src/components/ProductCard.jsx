
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition">

      <Link to={`/products/${product.id}`}>
        <div className="h-52 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>

        <p className="text-sm text-gray-500 mt-4">
          {product.category}
        </p>

        <h2 className="font-semibold text-gray-800 mt-2 line-clamp-2">
          {product.title}
        </h2>

        <div className="flex justify-between items-center mt-4">
          <h3 className="text-xl font-bold">
            ${product.price}
          </h3>

          <span className="text-yellow-500">
            ★ {product.rating?.rate}
          </span>
        </div>
      </Link>

      <button
        onClick={() => addToCart(product)}
        className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>

    </div>
  );
};

export default ProductCard;
