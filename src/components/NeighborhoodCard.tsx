import { MapPin } from 'lucide-react';
import { Card } from './Card';
import { Neighborhood } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

interface NeighborhoodCardProps {
  neighborhood: Neighborhood;
  roomCount?: number;
}

export function NeighborhoodCard({ neighborhood, roomCount = 0 }: NeighborhoodCardProps) {
  const navigate = useNavigate();
  const imageUrl = neighborhood.image_url || 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800';

  return (
    <Card hover onClick={() => navigate(`/quartier/${neighborhood.id}`)}>
      <div className="relative h-56 overflow-hidden">
        <img
          src={imageUrl}
          alt={neighborhood.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-2xl font-bold mb-1">{neighborhood.name}</h3>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{neighborhood.city}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{neighborhood.description}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">{roomCount} chambres disponibles</span>
          <span className="text-blue-600 font-medium">Voir plus →</span>
        </div>
      </div>
    </Card>
  );
}
