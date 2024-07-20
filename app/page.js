"use client";
import { useEffect, useState, useContext } from 'react'
import { supabase } from '@/supabaseClient'
import Link from 'next/link'
import { useAuth } from './context/authContext'

export default function Home() {
  const [apartments, setApartments] = useState([])
  const [search, setSearch] = useState('')
  const { user } = useAuth();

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
            <p>€{apartment.price}</p>
            <p>{apartment.description}</p>
            <Link href={`/apartmentDetail/${apartment.id}`}>
              <button className="text-green-500 hover:underline">View Details</button>
            </Link>
          </div>
        ))}
        {filteredApartments.length === 0 && <p>No apartments found. Try a different search.</p>}
      </div>
    </div>
  )
}
