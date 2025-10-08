import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Home, Users, Star, Euro } from 'lucide-react';

// Types
interface Neighborhood {
  id: string;
  name: string;
  city: string;
  description: string;
  image_url: string;
  lat: number;
  lng: number;
  created_at: string;
}

// Données mock
const mockNeighborhoods: Neighborhood[] = [
  {
    id: '1',
    name: 'Centre-ville',
    city: 'Cotonou',
    description: 'Cœur économique et culturel de Cotonou, idéal pour les professionnels. Proche des banques, restaurants et centres commerciaux.',
    image_url: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?w=800&q=80',
    lat: 6.3666,
    lng: 2.3912,
    created_at: '2024-01-01'
  },
  {
    id: '2',
    name: 'Akpakpa',
    city: 'Cotonou',
    description: 'Quartier résidentiel animé avec une vie locale authentique. Marchés traditionnels et ambiance chaleureuse.',
    image_url: 'https://images.unsplash.com/photo-1551524164-6ca64fb04d0a?w=800&q=80',
    lat: 6.3789,
    lng: 2.4345,
    created_at: '2024-01-01'
  },
  {
    id: '3',
    name: 'Cadjèhoun',
    city: 'Cotonou',
    description: 'Quartier huppé proche de l\'aéroport. Environnement calme et sécurisé avec de belles villas.',
    image_url: 'https://images.unsplash.com/photo-1564501049418-59bb3567d3a8?w=800&q=80',
    lat: 6.3547,
    lng: 2.3956,
    created_at: '2024-01-01'
  },
  {
    id: '4',
    name: 'Fidjrossè',
    city: 'Cotonou',
    description: 'Zone en développement rapide, parfaite pour les jeunes actifs. Prix abordables et bonnes connexions transports.',
    image_url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    lat: 6.3412,
    lng: 2.4123,
    created_at: '2024-01-01'
  },
  {
    id: '5',
    name: 'Ganhi',
    city: 'Cotonou',
    description: 'Quartier commerçant historique, célèbre pour son marché et son ambiance unique. Idéal pour les amateurs de culture.',
    image_url: 'https://images.unsplash.com/photo-1551524165-23d6ef4b330b?w=800&q=80',
    lat: 6.3598,
    lng: 2.4234,
    created_at: '2024-01-01'
  },
  {
    id: '6',
    name: 'Saint-Jean',
    city: 'Cotonou',
    description: 'Quartier résidentiel calme près de la plage. Parfait pour ceux qui recherchent la tranquillité près de la mer.',
    image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    lat: 6.3489,
    lng: 2.4456,
    created_at: '2024-01-01'
  }
];

// Composant NeighborhoodCard intégré directement
function NeighborhoodCard({ 
  neighborhood, 
  roomCount, 
  averagePrice,
  averageRating 
}: { 
  neighborhood: Neighborhood;
  roomCount: number;
  averagePrice: number;
  averageRating: number;
}) {
  return (
    <Link 
      to={`/recherche?neighborhood=${neighborhood.id}`}
      className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={neighborhood.image_url}
          alt={neighborhood.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white mb-1">{neighborhood.name}</h3>
          <div className="flex items-center gap-1 text-white/90">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{neighborhood.city}</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {neighborhood.description}
        </p>
        
        <div className="grid grid-cols-3 gap-4 text-center border-t border-gray-100 pt-4">
          <div>
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <Home className="w-4 h-4" />
            </div>
            <div className="font-semibold text-gray-900">{roomCount}</div>
            <div className="text-xs text-gray-500">Chambres</div>
          </div>
          
          <div>
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <Euro className="w-4 h-4" />
            </div>
            <div className="font-semibold text-gray-900">
              {averagePrice > 0 ? `${(averagePrice / 1000).toFixed(0)}k` : '-'}
            </div>
            <div className="text-xs text-gray-500">Moyenne</div>
          </div>
          
          <div>
            <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
              <Star className="w-4 h-4" />
            </div>
            <div className="font-semibold text-gray-900">
              {averageRating > 0 ? averageRating : '-'}
            </div>
            <div className="text-xs text-gray-500">Note</div>
          </div>
        </div>
        
        <button className="w-full mt-4 bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
          Voir les chambres
        </button>
      </div>
    </Link>
  );
}

// Composant Input intégré directement
function Input({ 
  label, 
  error, 
  className = '', 
  ...props 
}: React.InputHTMLAttributes<HTMLInputElement> & { 
  label?: string; 
  error?: string; 
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 bg-gray-50 font-medium transition-colors ${className} ${
          error ? 'border-red-500' : ''
        }`}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

export function Neighborhoods() {
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>(mockNeighborhoods);
  const [filteredNeighborhoods, setFilteredNeighborhoods] = useState<Neighborhood[]>(mockNeighborhoods);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Données mock pour les statistiques
  const roomCounts = {
    '1': 24,
    '2': 18,
    '3': 12,
    '4': 15,
    '5': 20,
    '6': 8
  };

  const averagePrices = {
    '1': 65000,
    '2': 45000,
    '3': 85000,
    '4': 40000,
    '5': 50000,
    '6': 75000
  };

  const averageRatings = {
    '1': 4.5,
    '2': 4.2,
    '3': 4.7,
    '4': 4.0,
    '5': 4.3,
    '6': 4.6
  };

  useEffect(() => {
    setLoading(false); // Simulation de chargement terminé
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredNeighborhoods(neighborhoods);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredNeighborhoods(
        neighborhoods.filter(
          (n) =>
            n.name.toLowerCase().includes(query) ||
            n.city.toLowerCase().includes(query) ||
            n.description.toLowerCase().includes(query)
        )
      );
    }
  }, [searchQuery, neighborhoods]);

  // Statistiques globales
  const totalRooms = Object.values(roomCounts).reduce((sum, count) => sum + count, 0);
  const totalNeighborhoods = neighborhoods.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1541336032412-2048a678540d?w=1600&q=80')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-indigo-700/90" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Explorez Cotonou
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Découvrez les meilleurs quartiers de la capitale économique du Bénin. 
              Trouvez l'emplacement parfait qui correspond à votre style de vie et votre budget.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mt-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher un quartier, une ville ou une description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-4 text-lg border-0 shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques Globales */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto mb-3">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{totalNeighborhoods}</div>
              <div className="text-gray-600">Quartiers</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{totalRooms}</div>
              <div className="text-gray-600">Chambres disponibles</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mx-auto mb-3">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">6</div>
              <div className="text-gray-600">Communautés actives</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-full mx-auto mb-3">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">4.4/5</div>
              <div className="text-gray-600">Note moyenne</div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Guide des Quartiers de Cotonou
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Chaque quartier de Cotonou a sa propre personnalité. Que vous cherchiez l'animation du centre-ville 
            ou la tranquillité des zones résidentielles, trouvez l'endroit qui vous ressemble.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-300" />
                <div className="p-6 space-y-3">
                  <div className="h-6 bg-gray-300 rounded" />
                  <div className="h-4 bg-gray-300 rounded" />
                  <div className="h-4 bg-gray-300 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredNeighborhoods.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Aucun quartier trouvé</h3>
            <p className="text-gray-600 mb-6">
              Essayez de modifier vos critères de recherche ou explorez tous nos quartiers disponibles.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Voir tous les quartiers
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gray-600">
                  <span className="font-semibold text-gray-900">{filteredNeighborhoods.length}</span> quartier{filteredNeighborhoods.length > 1 ? 's' : ''} correspondant{filteredNeighborhoods.length > 1 ? 's' : ''} à votre recherche
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Trier par :</span>
                <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Popularité</option>
                  <option>Prix croissant</option>
                  <option>Prix décroissant</option>
                  <option>Nombre de chambres</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNeighborhoods.map((neighborhood) => (
                <NeighborhoodCard
                  key={neighborhood.id}
                  neighborhood={neighborhood}
                  roomCount={roomCounts[neighborhood.id as keyof typeof roomCounts] || 0}
                  averagePrice={averagePrices[neighborhood.id as keyof typeof averagePrices] || 0}
                  averageRating={averageRatings[neighborhood.id as keyof typeof averageRatings] || 0}
                />
              ))}
            </div>
          </>
        )}

        {/* Section Informative */}
        <div className="mt-20 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Comment choisir son quartier à Cotonou ?
              </h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong className="text-gray-900">Centre-ville :</strong> Parfait pour les professionnels qui veulent être au cœur de l'action. Accès facile aux services et transports.
                </p>
                <p>
                  <strong className="text-gray-900">Quartiers résidentiels :</strong> Idéal pour ceux qui recherchent le calme et la sécurité, souvent avec de meilleurs rapports qualité-prix.
                </p>
                <p>
                  <strong className="text-gray-900">Proximité des transports :</strong> Essentiel si vous dépendez des transports en commun pour vos déplacements quotidiens.
                </p>
                <p>
                  <strong className="text-gray-900">Budget :</strong> Les prix varient considérablement d'un quartier à l'autre. Définissez votre budget avant de commencer vos recherches.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Conseils de recherche</h4>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Visitez le quartier à différentes heures de la journée</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Vérifiez la qualité des réseaux (électricité, eau, internet)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Renseignez-vous sur la sécurité du quartier</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Évaluez les temps de trajet vers votre lieu de travail/étude</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}