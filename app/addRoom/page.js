// app/add-room/page.js
"use client";
// app/add-room/page.js
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '../../supabaseClient'

export default function AddRoom() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const apartment_id = searchParams.get('apartment_id')
  const [name, setName] = useState('')
  const [size, setSize] = useState('')
  const [equipment, setEquipment] = useState('')
  const [imageFile, setImageFile] = useState(null) // State to hold the selected file
  const [message, setMessage] = useState(null)
  const [apartments, setApartments] = useState([])
  const [selectedApartment, setSelectedApartment] = useState(apartment_id || '')

  useEffect(() => {
    const fetchApartments = async () => {
      const { data, error } = await supabase.from('apartments').select('*')
      if (error) console.log('Error:', error)
      else setApartments(data)
    }

    fetchApartments()
  }, [])

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    setImageFile(file)
  }

  const uploadImage = async () => {
    if (!imageFile) return null

    const fileName = `${selectedApartment}-${Date.now()}-${imageFile.name}`
    const { data, error } = await supabase.storage
      .from('room-images')
      .upload(fileName, imageFile)

    if (error) {
      console.log('Error uploading image:', error)
      return null
    }

    const { publicURL } = supabase.storage
      .from('room-images')
      .getPublicUrl(data.path)

    return publicURL
  }

  const addRoom = async () => {
    const uploadedImageUrl = await uploadImage()

    const { data, error } = await supabase
      .from('rooms')
      .insert([
        { apartment_id: selectedApartment, name, size, equipment, image_url: uploadedImageUrl }
      ])

    if (error) {
      console.log('Error:', error)
      setMessage('Error adding room.')
    } else {
      console.log('Room added:', data)
      setMessage('Room added successfully!')
      setTimeout(() => {
        router.push(`/apartmentDetail/${selectedApartment}`)
      }, 2000)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-5">Add Room</h1>
      {message && <div className="mb-4 text-green-500">{message}</div>}
      <select
        value={selectedApartment}
        onChange={(e) => setSelectedApartment(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      >
        <option value="">Select Apartment</option>
        {apartments.map(apartment => (
          <option key={apartment.id} value={apartment.id}>
            {apartment.name}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      <input
        type="number"
        placeholder="Size"
        value={size}
        onChange={(e) => setSize(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      <textarea
        placeholder="Equipment"
        value={equipment}
        onChange={(e) => setEquipment(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      <input
        type="file"
        onChange={handleFileChange}
        className="w-full p-2 mb-4 border border-gray-300 rounded"
      />
      <button
        onClick={addRoom}
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        Add Room
      </button>
    </div>
  )
}
