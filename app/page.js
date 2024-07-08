// pages/index.js
"use client";
// pages/index.js
import { useEffect, useState } from 'react'
import { supabase } from '@/supabaseClient'
import Link from 'next/link'

export default function Home() {
  const [apartments, setApartments] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchApartments = async () => {
      const { data, error } = await supabase.from('apartments').select('*')
      if (error) console.log('Error:', error)
      else setApartments(data)
    }

    fetchApartments()
  }, [])

  const filteredApartments = apartments.filter(apartment =>
    apartment.location.toLowerCase().includes(search.toLowerCase()) ||
    apartment.price.toString().includes(search)
  )

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">Apartments</h1>
        <Link href="/addApartment">
          <button className="bg-blue-500 text-white p-2 rounded">Add Apartment</button>
        </Link>
      </div>
      <input
        type="text"
        placeholder="Search by location or price"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 mb-5 border border-gray-300 rounded"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredApartments.map(apartment => (
          <div key={apartment.id} className="p-5 border border-gray-300 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">{apartment.name}</h2>
            <p>{apartment.location}</p>
            <p>${apartment.price}</p>
            <p>{apartment.description}</p>
            <Link href={`/apartmentDetail/${apartment.id}`}>
              <button className="text-blue-500 hover:underline">View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
