"use client";
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '../../../supabaseClient';
import Link from 'next/link';

export default function ApartmentDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [apartment, setApartment] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const fetchApartment = async () => {
        const { data, error } = await supabase
          .from('apartments')
          .select('*')
          .eq('id', id)
          .single();

        if (error) console.log('Error:', error);
        else setApartment(data);
      };

      const fetchRooms = async () => {
        const { data, error } = await supabase
          .from('rooms')
          .select('*')
          .eq('apartment_id', id);

        if (error) console.log('Error:', error);
        else setRooms(data);
      };

      fetchApartment();
      fetchRooms();
      setLoading(false);
    }
  }, [id]);

  const deleteApartment = async () => {
    const { error } = await supabase
      .from('apartments')
      .delete()
      .eq('id', id);

    if (error) {
      console.log('Error deleting apartment:', error);
    } else {
      // Redirect to home page after deletion
      window.location.href = '/';
    }
  };

  const deleteRoom = async (roomId) => {
    const { error } = await supabase
      .from('rooms')
      .delete()
      .eq('id', roomId);

    if (error) {
      console.log('Error deleting room:', error);
    } else {
      // Refresh the rooms list after deletion
      setRooms(rooms.filter(room => room.id !== roomId));
    }
  };

  const editApartment = () => {
    router.push(`/editApartment/${id}`);
  };

  const editRoom = (roomId) => {
    router.push(`/editRoom/${roomId}`);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-5 bg-white shadow-lg rounded-lg">
      {apartment ? (
        <>
          <div className="flex justify-between items-center mb-5">
            <h1 className="text-3xl font-bold">{apartment.name}</h1>
            <div>
              <button 
                onClick={editApartment}
                className="bg-yellow-500 text-white p-2 rounded mr-2"
              >
                Edit Apartment
              </button>
              <button 
                onClick={deleteApartment}
                className="bg-red-500 text-white p-2 rounded"
              >
                Delete Apartment
              </button>
            </div>
          </div>
          <p className="mb-2"><strong>Location:</strong> {apartment.location}</p>
          <p className="mb-2"><strong>Price:</strong> ${apartment.price}</p>
          <p className="mb-4"><strong>Description:</strong> {apartment.description}</p>
          <Link href={`/addRoom?apartment_id=${apartment.id}`}>
            <button className="bg-blue-500 text-white p-2 rounded mb-5">
              Add Room
            </button>
          </Link>
          <Link href={`/`}>
            <button className="bg-blue-500 text-white p-2 rounded mb-5 ml-2">
              Home Page
            </button>
          </Link>

          <h2 className="text-2xl font-bold mt-10 mb-5">Rooms</h2>
          {rooms.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rooms.map(room => (
                <div key={room.id} className="p-5 border border-gray-300 rounded-lg shadow-md bg-white">
                  <h3 className="text-xl font-bold mb-2">{room.name}</h3>
                  <p><strong>Size:</strong> {room.size} m²</p>
                  <p><strong>Equipment:</strong> {room.equipment}</p>
                  {room.image_url && <img src={room.image_url} alt={room.name} className="mt-2 rounded-lg" />}
                  <div className="mt-4 flex justify-between">
                    <button 
                      onClick={() => editRoom(room.id)}
                      className="bg-yellow-500 text-white p-2 rounded"
                    >
                      Edit Room
                    </button>
                    <button 
                      onClick={() => deleteRoom(room.id)}
                      className="bg-red-500 text-white p-2 rounded"
                    >
                      Delete Room
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No rooms available. Please add a room.</p>
          )}
        </>
      ) : (
        <p>Apartment not found.</p>
      )}
    </div>
  );
}
