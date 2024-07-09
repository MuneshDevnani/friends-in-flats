"use client";
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '../../../supabaseClient'
import Link from 'next/link'

export default function ApartmentDetail() {
  const { id } = useParams()
  const [apartment, setApartment] = useState(null)
  const [rooms, setRooms] = useState([])

  useEffect(() => {
    if (id) {
      const fetchApartment = async () => {
        const { data, error } = await supabase
          .from('apartments')
          .select('*')
          .eq('id', id)
          .single()

        if (error) console.log('Error:', error)
        else setApartment(data)
      }

      const fetchRooms = async () => {
        const { data, error } = await supabase
          .from('rooms')
          .select('*')
          .eq('apartment_id', id)

        if (error) console.log('Error:', error)
        else setRooms(data)
    console.log("romms", data);
      }

      fetchApartment()
      fetchRooms()
    }
  }, [id])

  if (!apartment) return <div>Loading...</div>

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">{apartment.name}</h1>
      <p>{apartment.location}</p>
      <p>${apartment.price}</p>
      <p>{apartment.description}</p>
      {/* <Link href={`/addRoom?apartment_id=${apartment.id}`}>
        <button className="bg-blue-500 text-white p-2 rounded mt-5 inline-block">Add Room</button>
      </Link>
      <Link href={`/`}>
        <button className="bg-blue-500 text-white p-2 rounded mt-5 inline-block">Home page</button>
      </Link> */}

<div className="mt-5 space-x-4">
        <Link href={`/addRoom?apartment_id=${apartment.id}`}>
          <button className="bg-blue-500 text-white p-2 rounded">Add Room</button>
        </Link>
        <Link href="/">
          <button className="bg-blue-500 text-white p-2 rounded">Home Page</button>
        </Link>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-5">Rooms</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rooms.map(room => (
          <div key={room.id} className="p-5 border border-gray-300 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-2">{room.name}</h3>
            <p>Size: {room.size} m²</p>
            <p>Equipment: {room.equipment}</p>
            {room.image_url && <img src={room.image_url} alt={room.name} className="mt-2" />}
          </div>
        ))}
      </div>
    </div>
  )
}
