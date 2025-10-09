import React, { useState } from 'react';
import { MapPin, Home, Users, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

interface Neighborhood {
  id: number;
  name: string;
  position: { x: number; y: number };
  rooms: number;
  averagePrice: string;
  popularity: 'high' | 'medium' | 'low';
}

export function InteractiveMap() {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | null>(null);
  const [hoveredNeighborhood, setHoveredNeighborhood] = useState<number | null>(null);

  const neighborhoods: Neighborhood[] = [
    { id: 1, name: "Cotonou Centre", position: { x: 60, y: 40 }, rooms: 156, averagePrice: "35,000 FCFA", popularity: 'high' },
    { id: 2, name: "Godomey", position: { x: 45, y: 60 }, rooms: 89, averagePrice: "25,000 FCFA", popularity: 'medium' },
    { id: 3, name: "Calavi", position: { x: 75, y: 70 }, rooms: 67, averagePrice: "22,000 FCFA", popularity: 'medium' },
    { id: 4, name: "Akpakpa", position: { x: 35, y: 45 }, rooms: 45, averagePrice: "18,000 FCFA", popularity: 'low' },
    { id: 5, name: "Jéricho", position: { x: 80, y: 35 }, rooms: 112, averagePrice: "30,000 FCFA", popularity: 'high' },
    { id: 6, name: "Haie Vive", position: { x: 65, y: 55 }, rooms: 78, averagePrice: "28,000 FCFA", popularity: 'medium' }
  ];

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
      case 'low': return 'Peu demandé';
      default: return '';
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-teal-50 to-coral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-coral-100 text-coral-700 rounded-full text-sm font-semibold mb-4">
            🗺️ Explore Interactive
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Carte des Quartiers
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Découvrez les quartiers les plus populaires et leurs disponibilités
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Carte Interactive */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="relative bg-white rounded-2xl shadow-xl border border-gray-200 p-6 h-[500px]">
              {/* Fond de carte stylisé */}
              <div className="absolute inset-4 bg-gradient-to-br from-teal-100 to-coral-100 rounded-xl border-2 border-white shadow-inner">
                {/* Rivière/Route principale */}
                <div className="absolute top-1/2 left-0 right-0 h-2 bg-blue-200 transform -translate-y-1/2"></div>
                
                {/* Points de quartiers */}
                {neighborhoods.map((neighborhood) => (
                  <motion.button
                    key={neighborhood.id}
                    className={`absolute w-6 h-6 rounded-full border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 ${getPopularityColor(neighborhood.popularity)} ${
                      hoveredNeighborhood === neighborhood.id ? 'scale-150 z-10' : 'scale-100'
                    } transition-all duration-200`}
                    style={{
                      left: `${neighborhood.position.x}%`,
                      top: `${neighborhood.position.y}%`,
                    }}
                    onMouseEnter={() => setHoveredNeighborhood(neighborhood.id)}
                    onMouseLeave={() => setHoveredNeighborhood(null)}
                    onClick={() => setSelectedNeighborhood(neighborhood)}
                    whileHover={{ scale: 1.5 }}
                    whileTap={{ scale: 1.2 }}
                  >
                    <MapPin className="w-3 h-3 text-white" />
                  </motion.button>
                ))}

                {/* Étiquettes des quartiers au hover */}
                {neighborhoods.map((neighborhood) => (
                  <motion.div
                    key={neighborhood.id}
                    className={`absolute bg-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg border transform -translate-y-8 ${
                      hoveredNeighborhood === neighborhood.id ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                    } transition-all duration-200`}
                    style={{
                      left: `${neighborhood.position.x}%`,
                      top: `${neighborhood.position.y}%`,
                    }}
                  >
                    {neighborhood.name}
                  </motion.div>
                ))}
              </div>

              {/* Légende */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border">
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Très demandé</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>Moyen</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Peu demandé</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Panneau d'information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 h-[500px] overflow-y-auto"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-coral-500" />
              {selectedNeighborhood ? selectedNeighborhood.name : "Sélectionnez un quartier"}
            </h3>

            {selectedNeighborhood ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Home className="w-5 h-5 text-teal-600" />
                    <span className="font-semibold">Chambres disponibles</span>
                  </div>
                  <span className="text-lg font-bold text-teal-700">{selectedNeighborhood.rooms}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-coral-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-coral-600" />
                    <span className="font-semibold">Prix moyen</span>
                  </div>
                  <span className="text-lg font-bold text-coral-700">{selectedNeighborhood.averagePrice}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold">Popularité</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    selectedNeighborhood.popularity === 'high' 
                      ? 'bg-red-100 text-red-700' 
                      : selectedNeighborhood.popularity === 'medium'
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {getPopularityText(selectedNeighborhood.popularity)}
                  </span>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">À propos de ce quartier</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Quartier {selectedNeighborhood.popularity === 'high' ? 'très prisé' : selectedNeighborhood.popularity === 'medium' ? 'bien situé' : 'tranquille'} 
                    avec {selectedNeighborhood.rooms} chambres disponibles. 
                    {selectedNeighborhood.popularity === 'high' ? ' Idéal pour les étudiants et jeunes professionnels.' : 
                     selectedNeighborhood.popularity === 'medium' ? ' Bon rapport qualité-prix.' : ' Environnement calme et résidentiel.'}
                  </p>
                </div>

                <button className="w-full bg-coral-500 hover:bg-coral-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 mt-4">
                  Voir les chambres disponibles
                </button>
              </motion.div>
            ) : (
              <div className="text-center text-gray-500 h-full flex items-center justify-center">
                <div>
                  <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-lg">Cliquez sur un quartier pour voir les détails</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}