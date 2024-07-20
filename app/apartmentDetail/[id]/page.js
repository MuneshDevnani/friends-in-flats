"use client";
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '../../../supabaseClient';
import Link from 'next/link';
import { useAuth } from '../../context/authContext';

export default function ApartmentDetail() {
  const { user } = useAuth();
  const router = useRouter();
  const { id } = useParams();
  const [apartment, setApartment] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchApartment = async () => {
      const { data, error } = await supabase.from('apartments').select('*').eq('id', id).single();
      if (error) {
        console.log('Error fetching apartment:', error);
        return;
      }
      setApartment(data);
    };

    const fetchRooms = async () => {
      const { data, error } = await supabase.from('rooms').select('*').eq('apartment_id', id);
      if (error) {
        console.log('Error fetching rooms:', error);
        return;
      }
      setRooms(data);
    };

    fetchApartment();
    fetchRooms();
  }, [id]);

  const handleDeleteApartment = async () => {
    if(user){
      const { error } = await supabase.from('apartments').delete().eq('id', id);
      if (error) {
        console.log('Error deleting apartment:', error);
        return;
      }
      router.push('/');
    }else{
      router.push('/login');
    }
  };

  const handleDeleteRoom = async (roomId) => {
    if(user){
      const { error } = await supabase.from('rooms').delete().eq('id', roomId);
      if (error) {
        console.log('Error deleting room:', error);
        return;
      }
      setRooms(rooms.filter((room) => room.id !== roomId));
    }else{
      router.push('/login');
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
      {apartment && (
        <>
          <h1 className="text-2xl font-bold mb-5">{apartment.name}</h1>
          <button
            onClick={handleDeleteApartment}
            className="bg-red-500 text-white p-3 rounded mb-5 text-lg"
          >
            Delete Apartment
          </button>
          <Link href={`/editApartment/${id}`}>
            <button className="bg-blue-500 text-white p-3 rounded mb-5 ml-5 text-lg">
              Edit Apartment
            </button>
          </Link>
          <Link href={`/addRoom?apartment_id=${id}`}>
            <button className="bg-green-500 text-white p-3 rounded mb-5 ml-5 text-lg">
              Add Room
            </button>
          </Link>
          <p className="mb-2"><strong>Location:</strong> {apartment.location}</p>
          <p className="mb-2"><strong>Price:</strong> ${apartment.price}</p>
          <p className="mb-4"><strong>Description:</strong> {apartment.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {rooms.length > 0 ? (
              rooms.map((room) => (
                <div key={room.id} className="bg-gray-100 p-4 rounded-lg shadow-md flex flex-col">
                  {room.image_url && (
                    <img
                      src={room.image_url}
                      alt={room.name}
                      className="w-full h-40 object-cover mb-4 rounded"
                      style={{ maxHeight: '160px' }}
                    />
                  )}
                  <h2 className="text-lg font-semibold mb-2">{room.name}</h2>
                  <p className="text-sm mb-1">Size: {room.size}</p>
                  <p className="text-sm mb-2">Equipment: {room.equipment}</p>
                  <div className="flex justify-between mt-auto">
                    <button
                      onClick={() => handleDeleteRoom(room.id)}
                      className="bg-red-500 text-white p-2 rounded text-base"
                    >
                      Delete
                    </button>
                    <Link href={`/editRoom/${room.id}`}>
                      <button className="bg-blue-500 text-white p-2 rounded text-base">
                        Edit
                      </button>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p>No rooms available. Please add a room.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
