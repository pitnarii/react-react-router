import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../api/axios';

function EditProductForm() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    imageUrl: '',
    price: '',
    description: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/products/${productId}`);
        const product = response.data.data;
        if (product) {
          setFormData({
            name: product.name || '',
            imageUrl: product.imageUrl || product.image || '',
            price: product.price !== undefined ? String(product.price) : '',
            description: product.description || ''
          });
          setNotFound(false);
        } else {
          setNotFound(true);
        }
      } catch (err) {
        console.error(err);
        if (err.response && err.response.status === 404) {
          setNotFound(true);
        } else {
          setError('เกิดข้อผิดพลาดในการโหลดข้อมูลสินค้า');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, imageUrl, price, description } = formData;

    // Validation
    if (!name.trim() || !imageUrl.trim() || !price || !description.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (Number(price) <= 0) {
      setError('Price must be greater than 0.');
      return;
    }

    try {
      setError('');
      await axios.put(`/products/${productId}`, {
        name,
        imageUrl,
        image: imageUrl,
        price: Number(price),
        description
      });
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('ไม่สามารถแก้ไขสินค้าได้ กรุณาลองใหม่อีกครั้ง');
    }
  };

  if (loading) {
    return (
      <div className="bg-creamPeach border-2 border-mahoganyBorder rounded-2xl p-8 max-w-xl mx-auto shadow-md text-center">
        <p className="text-xl font-semibold text-mahoganyBorder">กำลังโหลดข้อมูลสินค้าเดิม...</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="bg-creamPeach border-2 border-mahoganyBorder rounded-2xl p-8 max-w-xl mx-auto shadow-md text-center">
        <h2 className="text-2xl font-bold text-mahoganyBorder mb-4">Product Not Found</h2>
        <p className="text-gray-700 mb-6">We could not find the product you are trying to edit.</p>
        <button
          onClick={() => navigate('/')}
          className="bg-primaryRed text-white font-semibold py-2 px-6 rounded-full hover:bg-opacity-90 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-creamPeach border-2 border-mahoganyBorder p-6 max-w-2xl mx-auto shadow-md">
      <h2 className="text-xl font-bold text-black mb-6 text-left">Edit Product Form</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg mb-4 text-sm font-medium text-left">
          {error}
        </div>
      )}

      <div className="flex items-center gap-4 mb-4">
        <label htmlFor="name" className="text-xl font-bold text-black whitespace-nowrap min-w-[70px] text-left">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          placeholder="Enter name here"
          onChange={handleChange}
          className="w-[320px] px-4 py-2 rounded-2xl border-2 border-mahoganyBorder focus:outline-none bg-white text-mahoganyBorder placeholder-[#9CBFB9] font-medium"
        />
      </div>

      <div className="flex items-center gap-4 mb-4">
        <label htmlFor="imageUrl" className="text-xl font-bold text-black whitespace-nowrap min-w-[70px] text-left">
          Image Url
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="text"
          value={formData.imageUrl}
          placeholder="Enter image url here"
          onChange={handleChange}
          className="w-[320px] px-4 py-2 rounded-2xl border-2 border-mahoganyBorder focus:outline-none bg-white text-mahoganyBorder placeholder-[#9CBFB9] font-medium"
        />
      </div>

      <div className="flex items-center gap-4 mb-4">
        <label htmlFor="price" className="text-xl font-bold text-black whitespace-nowrap min-w-[70px] text-left">
          Price
        </label>
        <input
          id="price"
          name="price"
          type="number"
          value={formData.price}
          placeholder="Enter price here"
          onChange={handleChange}
          className="w-[320px] px-4 py-2 rounded-2xl border-2 border-mahoganyBorder focus:outline-none bg-white text-mahoganyBorder placeholder-[#9CBFB9] font-medium"
        />
      </div>

      <div className="flex items-center gap-4 mb-6">
        <label htmlFor="description" className="text-xl font-bold text-black whitespace-nowrap min-w-[70px] text-left">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          placeholder="Enter description here"
          onChange={handleChange}
          rows={4}
          className="w-[350px] px-4 py-3 rounded-2xl border-2 border-mahoganyBorder focus:outline-none bg-white text-mahoganyBorder placeholder-[#9CBFB9] font-medium resize-none"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-primaryRed text-white font-semibold py-3 px-8 rounded-2xl hover:bg-opacity-90 transition-colors duration-200"
        >
          Update
        </button>
      </div>
    </form>
  );
}

export default EditProductForm;
