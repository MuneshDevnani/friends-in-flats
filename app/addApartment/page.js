"use client";
import { useState } from 'react'
import { supabase } from '../../supabaseClient'
import Link from 'next/link';

export default function AddApartment() {
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [message, setMessage] = useState(null)

  const addApartment = async () => {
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
        // Navigate to the add-room page with the newly created apartment ID
        window.history.pushState(null, '', `/`)
        window.location.reload()
      }, 2000)
    }
  }

  return (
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
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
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
  )
}

