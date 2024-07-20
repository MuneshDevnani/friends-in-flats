"use client";
import { useState } from 'react'
import { supabase } from '../../supabaseClient'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '../components/protectedRoute';

export default function AddApartment() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [message, setMessage] = useState(null)
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let tempErrors = {};
    if (!name.trim()) tempErrors.name = "Name is required.";
    if (!location.trim()) tempErrors.location = "Location is required.";
    if (!price) tempErrors.price = "Price must be entered.";
    if (!description.trim()) tempErrors.description = "Description is required.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const addApartment = async () => {
    if (!validateForm()) {
      return;
    }
    const { data, error } = await supabase
      .from('apartments')
      .insert([
        { name, location, price, description }
      ])

    if (error) {
      console.log('Error:', error)
      setMessage('Error adding apartment.')
    } else {
      console.log('Apartment added:', data)
      setMessage('Apartment added successfully!')
      setName('')
      setLocation('')
      setPrice('')
      setDescription('')
      setTimeout(() => {
        router.push(`/addRoom`)
      }, 2000)
    }
  }

  return (
    <ProtectedRoute>
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-5">Add Apartment</h1>
      {message && <div className="mb-4 text-green-500">{message}</div>}
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      {errors.name && <p className="text-red-500 mb-4 text-sm">{errors.name}</p>}
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
       {errors.location && <p className="text-red-500 mb-4 text-sm">{errors.location}</p>}
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      {errors.price && <p className="text-red-500 mb-4 text-sm">{errors.price}</p>}
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
       {errors.description && <p className="text-red-500 mb-4 text-sm">{errors.description}</p>}
      <button
        onClick={addApartment}
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        Add Apartment
      </button>
      <Link href="/">  
      <button className="w-full bg-blue-500 text-white p-2 mt-4 rounded">
        Home
      </button>
      </Link>
    </div>
    </ProtectedRoute>
  )
}

