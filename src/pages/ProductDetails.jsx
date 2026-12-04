
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import DetailCard from '../components/DetailCard';

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getSingleProduct = async () => {
    try {
      setLoading(true);
      setError(false);
      setProduct(null);

      const res = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );

      setProduct(res.data);
    } catch (error) {
      console.log('Error fetching product:', error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-24 text-xl">
        Loading product details...
      </div>
    );
  }

  if (error || !product || !product.id) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-bold text-gray-800">
          Product Not Found
        </h2>

        <Link
          to="/products"
          className="inline-block mt-5 text-blue-600 hover:underline"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <DetailCard product={product} />
    </div>
  );
};

export default ProductDetails;
