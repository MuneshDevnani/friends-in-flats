"use client";
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '../../../supabaseClient';
import ProtectedRoute from '../../components/protectedRoute';

export default function EditRoom() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState('');
  const [size, setSize] = useState('');
  const [equipment, setEquipment] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [apartmentId, setApartmentId] = useState('');

  useEffect(() => {
    if (id) {
      const fetchRoom = async () => {
        const { data, error } = await supabase
          .from('rooms')
          .select('*')
          .eq('id', id)
          .single();

        if (error) console.log('Error:', error);
        else {
          setName(data.name);
          setSize(data.size);
          setEquipment(data.equipment);
          setImageUrl(data.image_url);
          setApartmentId(data.apartment_id);
        }
      };

      fetchRoom();
    }
  }, [id]);

  const updateRoom = async () => {
    const { error } = await supabase
      .from('rooms')
      .update({ name, size, equipment, image_url: imageUrl })
      .eq('id', id);

    if (error) {
      console.log('Error updating room:', error);
    } else {
      router.push(`/apartmentDetail/${apartmentId}`);
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-md mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
        <h1 className="text-2xl font-bold mb-5">Edit Room</h1>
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
        {imageUrl && <img src={imageUrl} alt={name} className="mt-2 rounded-lg" />}
        <button
          onClick={updateRoom}
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Update Room
        </button>
      </div>
    </ProtectedRoute>
  );
}
