import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Filter, X, Search as SearchIcon, MapPin, Euro, Maximize2, Wifi, Tv, Car, UtensilsCrossed, Bath, Bus, Home, Star, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data amélioré
const mockNeighborhoods = [
  { id: '1', name: 'Centre-ville', city: 'Cotonou', rooms: 45 },
  { id: '2', name: 'Akpakpa', city: 'Cotonou', rooms: 32 },
  { id: '3', name: 'Cadjèhoun', city: 'Cotonou', rooms: 28 },
  { id: '4', name: 'Godomey', city: 'Cotonou', rooms: 41 },
  { id: '5', name: 'Calavi', city: 'Abomey-Calavi', rooms: 38 },
  { id: '6', name: 'Jéricho', city: 'Porto-Novo', rooms: 22 },
];

const mockRooms = [
  {
    id: '1',
    title: 'Chambre spacieuse au centre-ville',
    description: 'Belle chambre meublée avec tout le confort moderne, proche de toutes les commodités',
    price: 45000,
    surface_area: 25,
    address: 'Avenue Steinmetz, Cotonou',
    has_wifi: true,
    has_tv: true,
    has_parking: false,
    has_kitchen: true,
    has_bathroom: true,
    near_transport: true,
    neighborhood_id: '1',
    image_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    rating: 4.5,
    reviews: 23,
    available: true
  },
  {
    id: '2',
    title: 'Studio indépendant Akpakpa',
    description: 'Chambre calme et sécurisée avec espace cuisine intégré',
    price: 35000,
    surface_area: 18,
    address: 'Rue des Palmiers, Akpakpa',
    has_wifi: true,
    has_tv: false,
    has_parking: true,
    has_kitchen: true,
    has_bathroom: true,
    near_transport: true,
    neighborhood_id: '2',
    image_url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
    rating: 4.2,
    reviews: 15,
    available: true
  },
  {
    id: '3',
    title: 'Chambre moderne Cadjèhoun',
    description: 'Tout équipé, proche aéroport et centre d affaires',
    price: 50000,
    surface_area: 30,
    address: 'Boulevard de la Marina, Cadjèhoun',
    has_wifi: true,
    has_tv: true,
    has_parking: true,
    has_kitchen: false,
    has_bathroom: true,
    near_transport: false,
    neighborhood_id: '3',
    image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    rating: 4.8,
    reviews: 31,
    available: true
  },
  {
    id: '4',
    title: 'Appartement Godomey',
    description: 'Spacieux et lumineux avec balcon et vue dégagée',
    price: 38000,
    surface_area: 22,
    address: 'Route de l\'Aéroport, Godomey',
    has_wifi: true,
    has_tv: true,
    has_parking: true,
    has_kitchen: true,
    has_bathroom: true,
    near_transport: true,
    neighborhood_id: '4',
    image_url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    rating: 4.3,
    reviews: 18,
    available: true
  },
  {
    id: '5',
    title: 'Studio étudiant Calavi',
    description: 'Idéal pour étudiants, proche campus universitaire',
    price: 28000,
    surface_area: 16,
    address: 'Cité Universitaire, Calavi',
    has_wifi: true,
    has_tv: false,
    has_parking: false,
    has_kitchen: true,
    has_bathroom: true,
    near_transport: true,
    neighborhood_id: '5',
    image_url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80',
    rating: 4.0,
    reviews: 12,
    available: true
  },
  {
    id: '6',
    title: 'Chambre standing Jéricho',
    description: 'Haut standing avec piscine et fitness inclus',
    price: 65000,
    surface_area: 35,
    address: 'Zone Résidentielle, Jéricho',
    has_wifi: true,
    has_tv: true,
    has_parking: true,
    has_kitchen: true,
    has_bathroom: true,
    near_transport: false,
    neighborhood_id: '6',
    image_url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
    rating: 4.9,
    reviews: 27,
    available: true
  }
];

const amenityIcons = {
  has_wifi: { icon: Wifi, label: 'Wi-Fi', color: 'text-blue-600' },
  has_tv: { icon: Tv, label: 'TV', color: 'text-purple-600' },
  has_parking: { icon: Car, label: 'Parking', color: 'text-green-600' },
  has_kitchen: { icon: UtensilsCrossed, label: 'Cuisine', color: 'text-orange-600' },
  has_bathroom: { icon: Bath, label: 'Salle de bain', color: 'text-teal-600' },
  near_transport: { icon: Bus, label: 'Transport', color: 'text-red-600' },
};

// Types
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
  sortBy: string;
  city: string;
}

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [rooms] = useState(mockRooms);
  const [filteredRooms, setFilteredRooms] = useState(mockRooms);
  const [neighborhoods] = useState(mockNeighborhoods);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Récupérer les paramètres d'URL
  const initialQuery = searchParams.get('q') || '';
  const initialNeighborhood = searchParams.get('neighborhood') || '';
  const initialCity = searchParams.get('city') || '';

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
    sortBy: 'relevant',
    city: initialCity,
  });

  // Mettre à jour les paramètres d'URL
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (filters.query) params.set('q', filters.query);
    if (filters.neighborhoodId) params.set('neighborhood', filters.neighborhoodId);
    if (filters.city) params.set('city', filters.city);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.minSurface) params.set('minSurface', filters.minSurface);
    if (filters.maxSurface) params.set('maxSurface', filters.maxSurface);
    
    setSearchParams(params);
  }, [filters, setSearchParams]);

  // Filtrage dynamique amélioré
  useEffect(() => {
    setLoading(true);
    
    const filtered = rooms
      .filter(room => {
        // Filtre par recherche texte
        if (filters.query) {
          const query = filters.query.toLowerCase();
          const matches = 
            room.title.toLowerCase().includes(query) ||
            room.description.toLowerCase().includes(query) ||
            room.address.toLowerCase().includes(query);
          if (!matches) return false;
        }
        
        // Filtre par ville
        if (filters.city) {
          const neighborhood = neighborhoods.find(n => n.id === room.neighborhood_id);
          if (neighborhood?.city !== filters.city) return false;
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
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'surface':
            return b.surface_area - a.surface_area;
          case 'rating':
            return b.rating - a.rating;
          case 'reviews':
            return b.reviews - a.reviews;
          case 'relevant':
          default:
            return b.rating - a.rating; // Par défaut tri par note
        }
      });

    // Simuler un chargement
    setTimeout(() => {
      setFilteredRooms(filtered);
      setLoading(false);
    }, 300);
  }, [filters, rooms, neighborhoods]);

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.city) count++;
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
    
    if (filters.city) {
      chips.push({ key: 'city', label: filters.city });
    }
    
    if (filters.neighborhoodId) {
      const neighborhood = neighborhoods.find(n => n.id === filters.neighborhoodId);
      chips.push({ key: 'neighborhood', label: neighborhood?.name || '' });
    }
    
    if (filters.minPrice || filters.maxPrice) {
      const priceLabel = filters.minPrice && filters.maxPrice 
        ? `${parseInt(filters.minPrice).toLocaleString()} - ${parseInt(filters.maxPrice).toLocaleString()} FCFA`
        : filters.minPrice 
        ? `Min ${parseInt(filters.minPrice).toLocaleString()} FCFA`
        : `Max ${parseInt(filters.maxPrice).toLocaleString()} FCFA`;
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
    if (filterKey === 'city') {
      setFilters({ ...filters, city: '' });
    } else if (filterKey === 'neighborhood') {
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
      sortBy: 'relevant',
      city: '',
    });
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80';
  };

  const handleRoomClick = (roomId: string) => {
    navigate(`/chambre/${roomId}`);
  };

  const activeChips = getActiveFilterChips();
  const activeFiltersCount = getActiveFiltersCount();
  const uniqueCities = [...new Set(neighborhoods.map(n => n.city))];

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="text-sm text-gray-600 ml-1">({rating})</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Hero Header amélioré */}
      <div className="relative bg-gradient-to-r from-teal-600 to-coral-600 text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1560448204-e1a9a6b8dc7e?w=1600&q=80')"
          }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/90 to-coral-600/90" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">
              Trouvez votre chambre idéale
            </h1>
            <p className="text-teal-100 text-lg mb-8">
              {filteredRooms.length} chambres disponibles au Bénin
            </p>
            
            {/* Search Bar améliorée */}
            <div className="relative max-w-3xl">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par titre, description ou adresse..."
                value={filters.query}
                onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 text-lg shadow-xl border-0 focus:outline-none focus:ring-4 focus:ring-coral-300"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Contrôles supérieurs améliorés */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all border-2 border-transparent hover:border-coral-500 font-medium"
            >
              <Filter className="w-5 h-5" />
              Filtres
              {activeFiltersCount > 0 && (
                <span className="bg-coral-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Chips de filtres actifs */}
            <AnimatePresence>
              {activeChips.map((chip) => (
                <motion.div
                  key={chip.key}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2 px-4 py-2 bg-coral-100 text-coral-700 rounded-xl font-medium"
                >
                  <span>{chip.label}</span>
                  <button
                    onClick={() => removeFilter(chip.key)}
                    className="hover:bg-coral-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-sm text-gray-600 hover:text-gray-900 underline font-medium"
              >
                Tout effacer
              </button>
            )}
          </div>

          {/* Contrôles de vue et tri */}
          <div className="flex items-center gap-4">
            {/* Sélecteur de vue */}
            <div className="flex bg-white rounded-xl shadow-md p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-coral-500 text-white' : 'text-gray-600'
                }`}
              >
                <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                  <div className="bg-current rounded-sm" />
                  <div className="bg-current rounded-sm" />
                  <div className="bg-current rounded-sm" />
                  <div className="bg-current rounded-sm" />
                </div>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-coral-500 text-white' : 'text-gray-600'
                }`}
              >
                <div className="w-4 h-4 flex flex-col justify-between">
                  <div className="bg-current h-1 rounded-sm" />
                  <div className="bg-current h-1 rounded-sm" />
                  <div className="bg-current h-1 rounded-sm" />
                </div>
              </button>
            </div>

            {/* Tri */}
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
              className="px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-coral-500 bg-white font-medium"
            >
              <option value="relevant">Pertinence</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="rating">Meilleures notes</option>
              <option value="reviews">Plus de reviews</option>
              <option value="surface">Superficie</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar dynamique */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="lg:w-80"
              >
                <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 sticky top-8">
                  <div className="flex items-center justify-between pb-4 border-b">
                    <h2 className="text-xl font-bold text-gray-900">Filtres</h2>
                    <button
                      onClick={resetFilters}
                      className="text-sm text-coral-600 hover:text-coral-700 font-semibold"
                    >
                      Réinitialiser
                    </button>
                  </div>

                  {/* Ville */}
                  <div>
                    <label className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                      <MapPin className="w-4 h-4 text-coral-600" />
                      Ville
                    </label>
                    <select
                      value={filters.city}
                      onChange={(e) => setFilters({ ...filters, city: e.target.value, neighborhoodId: '' })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-coral-500 bg-gray-50 font-medium"
                    >
                      <option value="">Toutes les villes</option>
                      {uniqueCities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quartier (dynamique selon la ville) */}
                  <div>
                    <label className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                      <Home className="w-4 h-4 text-coral-600" />
                      Quartier
                    </label>
                    <select
                      value={filters.neighborhoodId}
                      onChange={(e) => setFilters({ ...filters, neighborhoodId: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-coral-500 bg-gray-50 font-medium"
                    >
                      <option value="">Tous les quartiers</option>
                      {neighborhoods
                        .filter(n => !filters.city || n.city === filters.city)
                        .map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.name} ({n.rooms} chambres)
                          </option>
                        ))}
                    </select>
                  </div>

                  {/* Prix */}
                  <div>
                    <label className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                      <Euro className="w-4 h-4 text-coral-600" />
                      Prix mensuel (FCFA)
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-coral-500 bg-gray-50 font-medium"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-coral-500 bg-gray-50 font-medium"
                      />
                    </div>
                  </div>

                  {/* Surface */}
                  <div>
                    <label className="flex items-center gap-2 font-semibold text-gray-900 mb-3">
                      <Maximize2 className="w-4 h-4 text-coral-600" />
                      Superficie (m²)
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minSurface}
                        onChange={(e) => setFilters({ ...filters, minSurface: e.target.value })}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-coral-500 bg-gray-50 font-medium"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxSurface}
                        onChange={(e) => setFilters({ ...filters, maxSurface: e.target.value })}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-coral-500 bg-gray-50 font-medium"
                      />
                    </div>
                  </div>

                  {/* Équipements */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Équipements</h3>
                    <div className="space-y-2">
                      {Object.entries(amenityIcons).map(([key, { icon: Icon, label }]) => (
                        <label key={key} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                          <input
                            type="checkbox"
                            checked={filters[key as keyof Filters] as boolean}
                            onChange={(e) => setFilters({ 
                              ...filters, 
                              [key]: e.target.checked 
                            })}
                            className="w-5 h-5 text-coral-600 rounded-lg focus:ring-2 focus:ring-coral-500"
                          />
                          <Icon className="w-5 h-5 text-gray-500" />
                          <span className="text-gray-700 font-medium">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Résultats */}
          <main className={`flex-1 ${!showFilters ? 'lg:col-span-full' : ''}`}>
            {loading ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className={`bg-white animate-pulse rounded-2xl shadow-md ${
                    viewMode === 'grid' ? 'h-96' : 'h-48'
                  }`} />
                ))}
              </div>
            ) : filteredRooms.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg p-16 text-center"
              >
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
                  className="px-6 py-3 bg-coral-500 text-white rounded-xl font-semibold hover:bg-coral-600 transition-colors"
                >
                  Réinitialiser les filtres
                </button>
              </motion.div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {filteredRooms.length} résultat{filteredRooms.length > 1 ? 's' : ''}
                  </h2>
                </div>
                
                <div className={`grid gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                    : 'grid-cols-1'
                }`}>
                  <AnimatePresence mode="popLayout">
                    {filteredRooms.map((room) => (
                      <motion.div
                        key={room.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        className={`bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer ${
                          viewMode === 'list' ? 'flex' : ''
                        }`}
                        onClick={() => handleRoomClick(room.id)}
                      >
                        <div className={`relative ${
                          viewMode === 'list' ? 'w-64 flex-shrink-0' : 'h-56'
                        } overflow-hidden bg-gray-200`}>
                          <img
                            src={room.image_url}
                            alt={room.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onError={handleImageError}
                          />
                          <div className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded-full shadow-lg">
                            <span className="font-bold text-coral-600">{room.price.toLocaleString()} FCFA</span>
                          </div>
                          {!room.available && (
                            <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                              <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold">
                                Non disponible
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-5 flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-bold text-gray-900 line-clamp-1 flex-1">
                              {room.title}
                            </h3>
                            {renderStars(room.rating)}
                          </div>
                          
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {room.description}
                          </p>
                          
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                            <MapPin className="w-4 h-4" />
                            <span className="line-clamp-1">{room.address}</span>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm font-semibold text-gray-700 mb-4 pb-4 border-b">
                            <span className="flex items-center gap-1">
                              <Maximize2 className="w-4 h-4 text-coral-600" />
                              {room.surface_area}m²
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4 text-coral-600" />
                              {room.reviews} avis
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap gap-2">
                            {Object.entries(amenityIcons).map(([key, { icon: Icon, label }]) => (
                              room[key as keyof typeof room] && (
                                <div key={key} className="flex items-center gap-1 px-2 py-1 bg-gray-50 text-gray-700 rounded-lg text-xs font-medium">
                                  <Icon className="w-3 h-3" />
                                  {label}
                                </div>
                              )
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}