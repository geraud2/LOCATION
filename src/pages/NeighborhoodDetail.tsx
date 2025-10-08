import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Home } from 'lucide-react';
import { supabase, Neighborhood, Room } from '../lib/supabase';
import { RoomCard } from '../components/RoomCard';

export function NeighborhoodDetail() {
  const { id } = useParams<{ id: string }>();
  const [neighborhood, setNeighborhood] = useState<Neighborhood | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const fetchData = async () => {
    try {
      const [neighborhoodRes, roomsRes] = await Promise.all([
        supabase.from('neighborhoods').select('*').eq('id', id).maybeSingle(),
        supabase.from('rooms').select('*').eq('neighborhood_id', id).eq('available', true),
      ]);

      if (neighborhoodRes.data) setNeighborhood(neighborhoodRes.data);
      if (roomsRes.data) setRooms(roomsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!neighborhood) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Quartier non trouvé</p>
        </div>
      </div>
    );
  }

  const imageUrl = neighborhood.image_url || 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=1200';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-96 bg-gray-900">
        <img
          src={imageUrl}
          alt={neighborhood.name}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <h1 className="text-5xl font-bold text-white mb-3">{neighborhood.name}</h1>
            <div className="flex items-center gap-2 text-white text-lg">
              <MapPin className="w-5 h-5" />
              <span>{neighborhood.city}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">À propos du quartier</h2>
          <p className="text-gray-600 leading-relaxed">{neighborhood.description}</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Home className="w-6 h-6 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-900">
              Chambres disponibles ({rooms.length})
            </h2>
          </div>

          {rooms.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <p className="text-gray-500 text-lg">
                Aucune chambre disponible dans ce quartier pour le moment
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
