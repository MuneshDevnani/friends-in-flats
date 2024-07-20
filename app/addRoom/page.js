"use client";
import { Suspense } from 'react';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '../../supabaseClient';
import Link from 'next/link';
import { useAuth } from '../context/authContext';

export default function AddRoom() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const apartment_id = searchParams.get('apartment_id');
  const [name, setName] = useState('');
  const [size, setSize] = useState('');
  const [equipment, setEquipment] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [apartments, setApartments] = useState([]);
  const [selectedApartment, setSelectedApartment] = useState(apartment_id || '');

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    const fetchApartments = async () => {
      const { data, error } = await supabase.from('apartments').select('*');
      if (error) console.log('Error:', error);
      else setApartments(data);
    };

    fetchApartments();
  }, [user, router]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setImageFile(file);
  };

  const validateInputs = () => {
    let errors = {};
    if (!name.trim()) errors.name = 'Room name is required.';
    if (!size) errors.size = 'Room size is required.';
    if (!equipment.trim()) errors.equipment = 'Equipment details are required.';
    if (!selectedApartment) errors.selectedApartment = 'You must select an apartment.';
    if (!imageFile) errors.imageFile = 'An image is required to add a room.';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const uploadImage = async () => {
    if (!imageFile) return null;

    const fileName = `${selectedApartment}-${Date.now()}-${imageFile.name}`;
    const { data, error } = await supabase.storage.from('room-images').upload(fileName, imageFile);

    if (error) {
      console.log('Error uploading image:', error);
      return null;
    }

    const { data: { publicUrl }, error: urlError } = supabase.storage.from('room-images').getPublicUrl(data.path);
    if (urlError) {
      console.log('Error getting public URL:', urlError);
      return null;
    }

    console.log("Public URL:", publicUrl);
    return publicUrl;
  };

  const addRoom = async () => {
    if (!validateInputs()) {
      return;
    }
    const uploadedImageUrl = await uploadImage();
    console.log("uploadedImageUrl", uploadedImageUrl);

    const { data, error } = await supabase.from('rooms').insert([
      { apartment_id: selectedApartment, name, size, equipment, image_url: uploadedImageUrl, user_id: user.id }
    ]);

    if (error) {
      console.log('Error:', error);
      setMessage('Error adding room.');
    } else {
      console.log('Room added:', data);
      setMessage('Room added successfully!');
      setTimeout(() => {
        router.push(`/apartmentDetail/${selectedApartment}`);
      }, 2000);
    }
  };

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="max-w-md mx-auto mt-10">
        <h1 className="text-2xl font-bold mb-5">Add Room</h1>
        {message && <div className="mb-4 text-blue-500">{message}</div>}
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
        {validationErrors.selectedApartment && <p className="text-red-500 text-sm">{validationErrors.selectedApartment}</p>}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        {validationErrors.name && <p className="text-red-500 mb-4 text-sm">{validationErrors.name}</p>}
        <input
          type="number"
          placeholder="Size"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        {validationErrors.size && <p className="text-red-500 mb-4 text-sm">{validationErrors.size}</p>}
        <textarea
          placeholder="Equipment"
          value={equipment}
          onChange={(e) => setEquipment(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        {validationErrors.equipment && <p className="text-red-500 mb-4 text-sm">{validationErrors.equipment}</p>}
        <input
          type="file"
          onChange={handleFileChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />
        {validationErrors.imageFile && <p className="text-red-500 mb-4 text-sm">{validationErrors.imageFile}</p>}
        <button
          onClick={addRoom}
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Add Room
        </button>
        <Link href="/">
          <button className="w-full bg-blue-500 text-white p-2 mt-4 rounded">
            Home
          </button>
        </Link>
      </div>
    </Suspense>
  );
}
