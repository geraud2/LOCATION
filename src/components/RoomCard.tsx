import { MapPin, Wifi, Tv, Square, Star } from 'lucide-react';
import { Card } from './Card';
import { Room } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

interface RoomCardProps {
  room: Room & { average_rating?: number; review_count?: number };
}

export function RoomCard({ room }: RoomCardProps) {
  const navigate = useNavigate();
  const imageUrl = room.images && room.images.length > 0 ? room.images[0] : 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800';

  return (
    <Card hover onClick={() => navigate(`/chambre/${room.id}`)}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={room.title}
          className="w-full h-full object-cover"
        />
        {room.available && (
          <span className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Disponible
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{room.title}</h3>
          {room.average_rating && (
            <div className="flex items-center gap-1 ml-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{room.average_rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{room.description}</p>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{room.address}</span>
        </div>
        <div className="flex items-center gap-3 mb-3 text-gray-600">
          {room.has_wifi && <Wifi className="w-4 h-4" />}
          {room.has_tv && <Tv className="w-4 h-4" />}
          <div className="flex items-center gap-1">
            <Square className="w-4 h-4" />
            <span className="text-sm">{room.surface_area}m²</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-gray-200">
          <div>
            <span className="text-2xl font-bold text-blue-600">{room.price}€</span>
            <span className="text-sm text-gray-500">/mois</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
