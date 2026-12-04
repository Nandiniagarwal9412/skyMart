
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    totalPrice,
    totalItems
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          Looks like you haven't added anything yet.
        </p>

        <Link
          to="/products"
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Shopping Cart ({totalItems})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-5">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-xl shadow-sm flex flex-col sm:flex-row gap-5"
              >

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-28 h-28 object-contain"
                />

                <div className="flex-1">

                  <h2 className="font-semibold text-gray-800">
                    {item.title}
                  </h2>

                  <p className="text-blue-600 font-bold mt-2">
                    ${item.price.toFixed(2)}
                  </p>

                  <div className="flex items-center gap-4 mt-4">

                    <button
                      onClick={() => decrementQuantity(item.id)}
                      className="border px-3 py-1 rounded hover:bg-gray-100"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => incrementQuantity(item.id)}
                      className="border px-3 py-1 rounded hover:bg-gray-100"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm ml-3 hover:underline"
                    >
                      Remove
                    </button>

                  </div>
                </div>

                <div className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-sm p-6 h-fit">

            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button
              className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700"
              onClick={() => alert('Checkout feature coming soon!')}
            >
              Proceed to Checkout
            </button>

            <Link
              to="/products"
              className="block text-center text-blue-600 mt-4 hover:underline"
            >
              Continue Shopping
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
