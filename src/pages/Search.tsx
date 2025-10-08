import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Filter, X, Search as SearchIcon, MapPin, Euro, Maximize2, Wifi, Tv, Car, UtensilsCrossed, Bath, Bus } from 'lucide-react';

// Mock data pour la démo
const mockNeighborhoods = [
  { id: '1', name: 'Centre-ville', city: 'Cotonou' },
  { id: '2', name: 'Akpakpa', city: 'Cotonou' },
  { id: '3', name: 'Cadjèhoun', city: 'Cotonou' },
  { id: '4', name: 'Fidjrossè', city: 'Cotonou' },
];

const mockRooms = [
  {
    id: '1',
    title: 'Chambre spacieuse au centre-ville',
    description: 'Belle chambre meublée avec tout le confort',
    price: 45000,
    surface_area: 25,
    address: 'Avenue Steinmetz',
    has_wifi: true,
    has_tv: true,
    has_parking: false,
    has_kitchen: true,
    has_bathroom: true,
    near_transport: true,
    neighborhood_id: '1',
    image_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
  },
  {
    id: '2',
    title: 'Studio indépendant Akpakpa',
    description: 'Chambre calme et sécurisée',
    price: 35000,
    surface_area: 18,
    address: 'Rue des Palmiers',
    has_wifi: true,
    has_tv: false,
    has_parking: true,
    has_kitchen: true,
    has_bathroom: true,
    near_transport: true,
    neighborhood_id: '2',
    image_url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
  },
  {
    id: '3',
    title: 'Chambre moderne Cadjèhoun',
    description: 'Tout équipé, proche aéroport',
    price: 50000,
    surface_area: 30,
    address: 'Boulevard de la Marina',
    has_wifi: true,
    has_tv: true,
    has_parking: true,
    has_kitchen: false,
    has_bathroom: true,
    near_transport: false,
    neighborhood_id: '3',
    image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  },
];

const amenityIcons = {
  has_wifi: { icon: Wifi, label: 'Wi-Fi' },
  has_tv: { icon: Tv, label: 'TV' },
  has_parking: { icon: Car, label: 'Parking' },
  has_kitchen: { icon: UtensilsCrossed, label: 'Cuisine' },
  has_bathroom: { icon: Bath, label: 'Salle de bain' },
  near_transport: { icon: Bus, label: 'Transport' },
};

// Type pour les filtres
interface Filters {
  query: string;
  neighborhoodId: string;
  minPrice: string;
  maxPrice: string;
  minSurface: string;
  maxSurface: string;
  has_wifi: boolean;
  has_tv: boolean;
  has_parking: boolean;
  has_kitchen: boolean;
  has_bathroom: boolean;
  near_transport: boolean;
}

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState(mockRooms);
  const [filteredRooms, setFilteredRooms] = useState(mockRooms);
  const [neighborhoods] = useState(mockNeighborhoods);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Récupérer les paramètres d'URL au chargement
  const initialQuery = searchParams.get('q') || '';
  const initialNeighborhood = searchParams.get('neighborhood') || '';

  const [filters, setFilters] = useState<Filters>({
    query: initialQuery,
    neighborhoodId: initialNeighborhood,
    minPrice: '',
    maxPrice: '',
    minSurface: '',
    maxSurface: '',
    has_wifi: false,
    has_tv: false,
    has_parking: false,
    has_kitchen: false,
    has_bathroom: false,
    near_transport: false,
  });

  // Mettre à jour les paramètres d'URL quand les filtres changent
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (filters.query) params.set('q', filters.query);
    if (filters.neighborhoodId) params.set('neighborhood', filters.neighborhoodId);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.minSurface) params.set('minSurface', filters.minSurface);
    if (filters.maxSurface) params.set('maxSurface', filters.maxSurface);
    
    setSearchParams(params);
  }, [filters, setSearchParams]);

  // CORRECTION : Ajout de la logique de filtrage
  useEffect(() => {
    const filtered = mockRooms.filter(room => {
      // Filtre par recherche texte
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const matches = 
          room.title.toLowerCase().includes(query) ||
          room.description.toLowerCase().includes(query) ||
          room.address.toLowerCase().includes(query);
        if (!matches) return false;
      }
      
      // Filtre par quartier
      if (filters.neighborhoodId && room.neighborhood_id !== filters.neighborhoodId) {
        return false;
      }
      
      // Filtre par prix
      if (filters.minPrice && room.price < parseInt(filters.minPrice)) return false;
      if (filters.maxPrice && room.price > parseInt(filters.maxPrice)) return false;
      
      // Filtre par superficie
      if (filters.minSurface && room.surface_area < parseInt(filters.minSurface)) return false;
      if (filters.maxSurface && room.surface_area > parseInt(filters.maxSurface)) return false;
      
      // Filtres équipements
      if (filters.has_wifi && !room.has_wifi) return false;
      if (filters.has_tv && !room.has_tv) return false;
      if (filters.has_parking && !room.has_parking) return false;
      if (filters.has_kitchen && !room.has_kitchen) return false;
      if (filters.has_bathroom && !room.has_bathroom) return false;
      if (filters.near_transport && !room.near_transport) return false;
      
      return true;
    });
    
    setFilteredRooms(filtered);
  }, [filters]);

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.neighborhoodId) count++;
    if (filters.minPrice || filters.maxPrice) count++;
    if (filters.minSurface || filters.maxSurface) count++;
    if (filters.has_wifi) count++;
    if (filters.has_tv) count++;
    if (filters.has_parking) count++;
    if (filters.has_kitchen) count++;
    if (filters.has_bathroom) count++;
    if (filters.near_transport) count++;
    
    return count;
  };

  const getActiveFilterChips = () => {
    const chips: { key: string; label: string }[] = [];
    
    if (filters.neighborhoodId) {
      const neighborhood = neighborhoods.find(n => n.id === filters.neighborhoodId);
      chips.push({ key: 'neighborhood', label: neighborhood?.name || '' });
    }
    
    if (filters.minPrice || filters.maxPrice) {
      const priceLabel = filters.minPrice && filters.maxPrice 
        ? `${filters.minPrice}€ - ${filters.maxPrice}€`
        : filters.minPrice 
        ? `Min ${filters.minPrice}€`
        : `Max ${filters.maxPrice}€`;
      chips.push({ key: 'price', label: priceLabel });
    }
    
    if (filters.minSurface || filters.maxSurface) {
      const surfaceLabel = filters.minSurface && filters.maxSurface 
        ? `${filters.minSurface}-${filters.maxSurface}m²`
        : filters.minSurface 
        ? `Min ${filters.minSurface}m²`
        : `Max ${filters.maxSurface}m²`;
      chips.push({ key: 'surface', label: surfaceLabel });
    }
    
    if (filters.has_wifi) chips.push({ key: 'has_wifi', label: 'Wi-Fi' });
    if (filters.has_tv) chips.push({ key: 'has_tv', label: 'TV' });
    if (filters.has_parking) chips.push({ key: 'has_parking', label: 'Parking' });
    if (filters.has_kitchen) chips.push({ key: 'has_kitchen', label: 'Cuisine' });
    if (filters.has_bathroom) chips.push({ key: 'has_bathroom', label: 'Salle de bain' });
    if (filters.near_transport) chips.push({ key: 'near_transport', label: 'Transport' });
    
    return chips;
  };

  const removeFilter = (filterKey: string) => {
    if (filterKey === 'neighborhood') {
      setFilters({ ...filters, neighborhoodId: '' });
    } else if (filterKey === 'price') {
      setFilters({ ...filters, minPrice: '', maxPrice: '' });
    } else if (filterKey === 'surface') {
      setFilters({ ...filters, minSurface: '', maxSurface: '' });
    } else {
      setFilters({ 
        ...filters, 
        [filterKey]: false 
      });
    }
  };

  const resetFilters = () => {
    setFilters({
      query: '',
      neighborhoodId: '',
      minPrice: '',
      maxPrice: '',
      minSurface: '',
      maxSurface: '',
      has_wifi: false,
      has_tv: false,
      has_parking: false,
      has_kitchen: false,
      has_bathroom: false,
      near_transport: false,
    });
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80';
  };

  const handleCheckboxChange = (key: keyof Filters, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      [key]: checked
    }));
  };

  const handleRoomClick = (roomId: string) => {
    navigate(`/chambre/${roomId}`);
  };

  const activeChips = getActiveFilterChips();
  const activeFiltersCount = getActiveFiltersCount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1560448204-e1a9a6b8dc7e?w=1600&q=80')"
          }}
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-indigo-700/90" />
        
        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">
            Trouvez votre chambre idéale
          </h1>
          <p className="text-blue-100 text-lg mb-8">
            {filteredRooms.length} chambres disponibles à Cotonou
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-3xl">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par titre, description ou adresse..."
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 text-lg shadow-xl border-0 focus:outline-none focus:ring-4 focus:ring-blue-300"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-500 font-medium"
          >
            <Filter className="w-5 h-5" />
            Filtres
            {activeFiltersCount > 0 && (
              <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Active Filter Chips */}
          {activeChips.map((chip) => (
            <div
              key={chip.key}
              className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-medium"
            >
              <span>{chip.label}</span>
              <button
                onClick={() => removeFilter(chip.key)}
                className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}

          {activeFiltersCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-sm text-gray-600 hover:text-gray-900 underline font-medium"
            >
              Tout effacer
            </button>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside
            className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 sticky top-8">
              <div className="flex items-center justify-between pb-4 border-b">
                <h2 className="text-xl font-bold text-gray-900">Filtres</h2>
                <button
                  onClick={resetFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Réinitialiser
                </button>
              </div>

              {/* Neighborhood */}
              <div>
                <label className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Quartier
                </label>
                <select
                  value={filters.neighborhoodId}
                  onChange={(e) => setFilters({ ...filters, neighborhoodId: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 bg-gray-50 font-medium"
                >
                  <option value="">Tous les quartiers</option>
                  {neighborhoods.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.name} - {n.city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                  <Euro className="w-4 h-4 text-blue-600" />
                  Prix par mois (FCFA)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 bg-gray-50 font-medium"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 bg-gray-50 font-medium"
                  />
                </div>
              </div>

              {/* Surface */}
              <div>
                <label className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                  <Maximize2 className="w-4 h-4 text-blue-600" />
                  Superficie (m²)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minSurface}
                    onChange={(e) => setFilters({ ...filters, minSurface: e.target.value })}
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 bg-gray-50 font-medium"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxSurface}
                    onChange={(e) => setFilters({ ...filters, maxSurface: e.target.value })}
                    className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 bg-gray-50 font-medium"
                  />
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Équipements</h3>
                <div className="space-y-2">
                  {/* Wi-Fi */}
                  <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.has_wifi}
                      onChange={(e) => handleCheckboxChange('has_wifi', e.target.checked)}
                      className="w-5 h-5 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <Wifi className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">Wi-Fi</span>
                  </label>

                  {/* TV */}
                  <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.has_tv}
                      onChange={(e) => handleCheckboxChange('has_tv', e.target.checked)}
                      className="w-5 h-5 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <Tv className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">TV</span>
                  </label>

                  {/* Parking */}
                  <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.has_parking}
                      onChange={(e) => handleCheckboxChange('has_parking', e.target.checked)}
                      className="w-5 h-5 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <Car className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">Parking</span>
                  </label>

                  {/* Cuisine */}
                  <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.has_kitchen}
                      onChange={(e) => handleCheckboxChange('has_kitchen', e.target.checked)}
                      className="w-5 h-5 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <UtensilsCrossed className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">Cuisine</span>
                  </label>

                  {/* Salle de bain */}
                  <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.has_bathroom}
                      onChange={(e) => handleCheckboxChange('has_bathroom', e.target.checked)}
                      className="w-5 h-5 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <Bath className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">Salle de bain</span>
                  </label>

                  {/* Transport */}
                  <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={filters.near_transport}
                      onChange={(e) => handleCheckboxChange('near_transport', e.target.checked)}
                      className="w-5 h-5 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <Bus className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">Transport</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <main className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-96 bg-white animate-pulse rounded-2xl shadow-md" />
                ))}
              </div>
            ) : filteredRooms.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <SearchIcon className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Aucune chambre trouvée
                </h3>
                <p className="text-gray-500 text-lg mb-6">
                  Essayez de modifier vos critères de recherche
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {filteredRooms.length} résultat{filteredRooms.length > 1 ? 's' : ''}
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredRooms.map((room) => (
                    <div
                      key={room.id}
                      className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
                      onClick={() => handleRoomClick(room.id)}
                    >
                      <div className="relative h-56 overflow-hidden bg-gray-200">
                        <img
                          src={room.image_url}
                          alt={room.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={handleImageError}
                        />
                        <div className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded-full shadow-lg">
                          <span className="font-bold text-blue-600">{room.price.toLocaleString()} FCFA</span>
                        </div>
                      </div>
                      
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
                          {room.title}
                        </h3>
                        
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {room.description}
                        </p>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                          <MapPin className="w-4 h-4" />
                          <span className="line-clamp-1">{room.address}</span>
                        </div>
                        
                        <div className="flex items-center gap-3 text-sm font-semibold text-gray-700 mb-4 pb-4 border-b">
                          <span className="flex items-center gap-1">
                            <Maximize2 className="w-4 h-4 text-blue-600" />
                            {room.surface_area}m²
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {room.has_wifi && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium">
                              <Wifi className="w-3 h-3" />
                              Wi-Fi
                            </div>
                          )}
                          {room.has_tv && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium">
                              <Tv className="w-3 h-3" />
                              TV
                            </div>
                          )}
                          {room.has_parking && (
                            <div className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-medium">
                              <Car className="w-3 h-3" />
                              Parking
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}