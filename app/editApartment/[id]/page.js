"use client";
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '../../../supabaseClient';
import ProtectedRoute from '../../components/protectedRoute';

export default function EditApartment() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (id) {
      const fetchApartment = async () => {
        const { data, error } = await supabase
          .from('apartments')
          .select('*')
          .eq('id', id)
          .single();

        if (error) console.log('Error:', error);
        else {
          setName(data.name);
          setLocation(data.location);
          setPrice(data.price);
          setDescription(data.description);
        }
      };

      fetchApartment();
    }
  }, [id]);

  const updateApartment = async () => {
    const { error } = await supabase
      .from('apartments')
      .update({ name, location, price, description })
      .eq('id', id);

    if (error) {
      console.log('Error updating apartment:', error);
    } else {
      router.push(`/apartmentDetail/${id}`);
    }
  };

  return (
    <ProtectedRoute>
    <div className="max-w-md mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-5">Edit Apartment</h1>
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
        onClick={updateApartment}
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        Update Apartment
      </button>
    </div>
    </ProtectedRoute>
  );
}
