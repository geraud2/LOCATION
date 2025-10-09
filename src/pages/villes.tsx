import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { motion } from 'framer-motion';

interface City {
  id: number;
  name: string;
  description: string;
  image: string;
  fallbackImage: string;
  stats: string;
  price: string;
  rooms: number;
  neighborhoods: number;
  popularity: 'high' | 'medium' | 'low';
}

export function Villes() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const cities: City[] = [
    {
      id: 1,
      name: "Cotonou",
      description: "Centre économique du Bénin avec des infrastructures modernes et une vie nocturne animée",
      image: "https://images.unsplash.com/photo-1610478767429-c9a150e7aa7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Capital économique",
      price: "25,000 - 50,000 FCFA",
      rooms: 1250,
      neighborhoods: 12,
      popularity: 'high'
    },
    {
      id: 2,
      name: "Porto-Novo",
      description: "Capitale administrative riche en histoire et culture, ambiance calme et authentique",
      image: "https://images.unsplash.com/photo-1596433179901-9db4d3b9b2e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Capitale administrative",
      price: "20,000 - 40,000 FCFA",
      rooms: 680,
      neighborhoods: 8,
      popularity: 'medium'
    },
    {
      id: 3,
      name: "Parakou",
      description: "Porte d'entrée du Nord Bénin, ville commerçante au carrefour des cultures",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Ville carrefour",
      price: "18,000 - 35,000 FCFA",
      rooms: 420,
      neighborhoods: 6,
      popularity: 'medium'
    },
    {
      id: 4,
      name: "Abomey-Calavi",
      description: "Ville universitaire dynamique, proche de Cotonou avec une population jeune et active",
      image: "https://images.unsplash.com/photo-1626689188536-3e9d9d7f3a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Ville universitaire",
      price: "15,000 - 30,000 FCFA",
      rooms: 890,
      neighborhoods: 10,
      popularity: 'high'
    },
    {
      id: 5,
      name: "Ouidah",
      description: "Ville historique et côtière, berceau de la culture vodoun et du patrimoine colonial",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Ville historique",
      price: "22,000 - 45,000 FCFA",
      rooms: 310,
      neighborhoods: 5,
      popularity: 'medium'
    },
    {
      id: 6,
      name: "Natitingou",
      description: "Porte d'entrée de la région de l'Atacora, paysages magnifiques et culture locale authentique",
      image: "https://images.unsplash.com/photo-1501785887917-7ef5b02c4c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Ville touristique",
      price: "16,000 - 32,000 FCFA",
      rooms: 280,
      neighborhoods: 4,
      popularity: 'low'
    },
    {
      id: 7,
      name: "Lokossa",
      description: "Ville agricole du Mono, ambiance paisible et communauté accueillante",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Ville agricole",
      price: "14,000 - 28,000 FCFA",
      rooms: 190,
      neighborhoods: 3,
      popularity: 'low'
    },
    {
      id: 8,
      name: "Djougou",
      description: "Important centre commercial du Nord-Ouest, marché animé et culture diversifiée",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      stats: "Centre commercial",
      price: "17,000 - 33,000 FCFA",
      rooms: 240,
      neighborhoods: 4,
      popularity: 'low'
    }
  ];

  const filteredCities = cities.filter(city => {
    const matchesSearch = city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         city.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'high') return matchesSearch && city.popularity === 'high';
    if (selectedFilter === 'medium') return matchesSearch && city.popularity === 'medium';
    if (selectedFilter === 'low') return matchesSearch && city.popularity === 'low';
    
    return matchesSearch;
  });

  const getPopularityColor = (popularity: string) => {
    switch (popularity) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-orange-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getPopularityText = (popularity: string) => {
    switch (popularity) {
      case 'high': return 'Très demandé';
      case 'medium': return 'Demande moyenne';
      case 'low': return 'Moins demandé';
      default: return '';
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-300 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header avec image de fond */}
      <section 
        className="relative py-20 text-white"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1572120360610-d971b9d7767c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-coral-800/70" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              Villes du Bénin
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto mb-8 leading-relaxed">
              Découvrez toutes les villes où nous proposons des chambres de qualité
            </p>
            
            {/* Search Bar améliorée */}
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <Input
                  type="text"
                  placeholder="Rechercher une ville..."
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  className="flex-1 h-12 text-lg bg-white/90 rounded-xl placeholder-gray-500 border-0 focus:ring-2 focus:ring-coral-400"
                />
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="h-12 px-4 bg-white/90 rounded-xl text-gray-700 border-0 focus:ring-2 focus:ring-coral-400 text-base"
                >
                  <option value="all">Toutes les villes</option>
                  <option value="high">Très demandées</option>
                  <option value="medium">Demande moyenne</option>
                  <option value="low">Moins demandées</option>
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {filteredCities.map((city, index) => (
              <motion.div
                key={city.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300"
                onClick={() => navigate(`/recherche?ville=${city.name}`)}
              >
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.name}
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      e.currentTarget.src = city.fallbackImage;
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent" />
                  
                  {/* Popularity Badge */}
                  <div className="absolute top-4 right-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${getPopularityColor(city.popularity)}`}>
                      {index === 0 ? "🌟 Top" : `★ ${index + 1}`}
                    </div>
                  </div>
                  
                  {/* City Info Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">{city.name}</h3>
                    <p className="text-coral-300 text-sm">{city.stats}</p>
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                    {city.description}
                  </p>
                  
                  {/* Stats sans icônes */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="text-gray-600">
                      <div className="font-semibold text-teal-600">{city.rooms}+</div>
                      <div className="text-xs">Chambres</div>
                    </div>
                    <div className="text-gray-600">
                      <div className="font-semibold text-coral-600">{city.neighborhoods}</div>
                      <div className="text-xs">Quartiers</div>
                    </div>
                  </div>

                  {/* Price and Popularity */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-lg font-bold text-coral-600">{city.price}</span>
                      <div className="text-xs text-gray-500">par mois</div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      city.popularity === 'high' 
                        ? 'bg-red-100 text-red-700' 
                        : city.popularity === 'medium'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {getPopularityText(city.popularity)}
                    </div>
                  </div>

                  {/* Bouton sans icône */}
                  <Button className="w-full bg-coral-500 hover:bg-coral-600 text-white border-0 py-3 text-base font-semibold">
                    Voir les chambres
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredCities.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🏙️</div>
              <h3 className="text-2xl font-semibold text-gray-600 mb-3">
                Aucune ville trouvée
              </h3>
              <p className="text-gray-500 text-lg">
                Essayez de modifier vos critères de recherche
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section améliorée */}
      <section className="py-16 bg-gradient-to-br from-teal-50 to-coral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Couverture Nationale
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Nous sommes présents dans les principales villes du Bénin pour vous servir
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center">
            {[
              { value: cities.length, label: "Villes couvertes", color: "text-coral-600" },
              { value: cities.reduce((acc, city) => acc + city.rooms, 0).toLocaleString(), label: "Chambres disponibles", color: "text-teal-600" },
              { value: cities.reduce((acc, city) => acc + city.neighborhoods, 0), label: "Quartiers actifs", color: "text-blue-600" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              >
                <div className={`text-4xl sm:text-5xl font-bold ${stat.color} mb-3`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 text-lg font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Prêt à trouver votre ville idéale ?
            </h2>
            <p className="text-gray-300 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
              Explorez nos villes et découvrez des milliers de chambres adaptées à vos besoins
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/recherche')}
                className="bg-coral-500 hover:bg-coral-600 text-white font-bold px-8 py-4 rounded-xl text-lg"
              >
                Commencer la recherche
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/')}
                className="border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl text-lg"
              >
                Retour à l'accueil
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}