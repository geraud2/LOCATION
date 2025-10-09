import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, Users, Home, Shield, Heart, Eye } from 'lucide-react';
import { supabase, Neighborhood, Room } from '../lib/supabase';
import { NeighborhoodCard } from '../components/NeighborhoodCard';
import { RoomCard } from '../components/RoomCard';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { motion } from 'framer-motion';
// Ajoute cette importation en haut
import { InteractiveMap } from '../components/InteractiveMap';

// Dans le return de HomePage, ajoute cette section après "Popular Cities"
<InteractiveMap />
interface City {
  id: number;
  name: string;
  description: string;
  image: string;
  fallbackImage: string;
  stats: string;
  price: string;
}

export function HomePage() {
  const navigate = useNavigate();
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([]);
  const [featuredRooms, setFeaturedRooms] = useState<Room[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [neighborhoodsRes, roomsRes] = await Promise.all([
        supabase.from('neighborhoods').select('*').limit(6),
        supabase.from('rooms').select('*').eq('available', true).limit(6),
      ]);

      if (neighborhoodsRes.data) setNeighborhoods(neighborhoodsRes.data);
      if (roomsRes.data) setFeaturedRooms(roomsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/recherche?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const popularCities: City[] = [
    {
      id: 1,
      name: "Cotonou",
      description: "Vibrant economic hub with modern amenities",
      image: "https://images.unsplash.com/photo-1610478767429-c9a150e7aa7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stats: "200+ rooms",
      price: "From 25,000 FCFA/month"
    },
    {
      id: 2,
      name: "Porto-Novo",
      description: "Cultural capital with serene neighborhoods",
      image: "https://images.unsplash.com/photo-1596433179901-9db4d3b9b2e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stats: "80+ rooms",
      price: "From 20,000 FCFA/month"
    },
    {
      id: 3,
      name: "Parakou",
      description: "Northern gateway with affordable living",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stats: "60+ rooms",
      price: "From 18,000 FCFA/month"
    },
    {
      id: 4,
      name: "Abomey-Calavi",
      description: "University town near Cotonou",
      image: "https://images.unsplash.com/photo-1626689188536-3e9d9d7f3a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stats: "120+ rooms",
      price: "From 15,000 FCFA/month"
    },
    {
      id: 5,
      name: "Ouidah",
      description: "Historic coastal town with charm",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stats: "40+ rooms",
      price: "From 22,000 FCFA/month"
    },
    {
      id: 6,
      name: "Natitingou",
      description: "Scenic gateway to Atacora region",
      image: "https://images.unsplash.com/photo-1501785887917-7ef5b02c4c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      fallbackImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stats: "35+ rooms",
      price: "From 16,000 FCFA/month"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/70 to-coral-800/60" />
        
        <div className="relative max-w-7xl mx-auto w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto text-white"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/20"
            >
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="font-semibold text-sm">Benin's #1 Rental Platform</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
              Discover Your{' '}
              <motion.span
                initial={{ x: -30 }}
                animate={{ x: 0 }}
                transition={{ duration: 0.6 }}
                className="text-coral-400 block"
              >
                Perfect Home
              </motion.span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl mb-8 text-teal-100 leading-relaxed max-w-3xl mx-auto">
              Explore thousands of furnished rooms in Benin's top cities
            </p>

            <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-8">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20"
              >
                <Input
                  type="text"
                  placeholder="🔍 Search for a city or neighborhood..."
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  className="flex-1 h-14 text-base sm:text-lg bg-white/90 rounded-xl placeholder-gray-400 focus:ring-2 focus:ring-coral-400 shadow-md"
                />
                <Button
                  type="submit"
                  className="h-14 px-6 sm:px-8 bg-coral-500 hover:bg-coral-600 border-0 rounded-xl text-white font-bold text-base sm:text-lg shadow-lg flex items-center justify-center"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Find Now
                </Button>
              </motion.div>
            </form>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap justify-center gap-4 sm:gap-6 text-white mt-8"
            >
              {[
                { icon: Users, stat: "5,000+", label: "Happy Tenants" },
                { icon: Home, stat: "2,000+", label: "Available Rooms" },
                { icon: Shield, stat: "100%", label: "Verified Listings" }
              ].map((item, index) => (
                <motion.div
                  variants={itemVariants}
                  key={index}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-lg px-4 py-3 shadow-md min-w-[160px]"
                >
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-coral-400" />
                  <div>
                    <div className="font-bold text-base sm:text-lg">{item.stat}</div>
                    <div className="text-teal-100 text-xs sm:text-sm">{item.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Popular Cities */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 bg-coral-100 text-coral-700 rounded-full text-sm font-semibold mb-4">
              🌆 Top Destinations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Explore Benin's Best Cities
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Find your ideal room in the most sought-after locations
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {popularCities.map((city, index) => (
              <motion.div
                key={city.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300"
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
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white">{city.name}</h3>
                    <p className="text-coral-300 text-sm">{city.stats}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="px-3 py-1 bg-coral-500 rounded-full text-xs font-bold text-white shadow-md">
                      {index === 0 ? "🌟 Top" : `★ ${index + 1}`}
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">
                    {city.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-base sm:text-lg font-bold text-coral-600">
                      {city.price}
                    </span>
                    <Button className="bg-coral-500 hover:bg-coral-600 text-white border-0 px-3 sm:px-4 py-2 rounded-lg text-sm">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button
              onClick={() => navigate('/villes')}
              className="bg-coral-500 hover:bg-coral-600 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold shadow-lg text-base sm:text-lg"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Explore All Cities
            </Button>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="inline-block px-4 py-2 bg-coral-100 text-coral-700 rounded-full text-sm font-semibold mb-4">
              ⚡ Quick & Easy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Rent Your Room in 3 Steps
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              Find and book your perfect room with ease
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12"
          >
            {[
              {
                step: "01",
                icon: Search,
                title: "Search",
                description: "Browse rooms by budget, city, and preferences"
              },
              {
                step: "02",
                icon: Eye,
                title: "Explore",
                description: "View HD photos and detailed listings"
              },
              {
                step: "03",
                icon: Heart,
                title: "Book",
                description: "Contact owners and secure your rental"
              }
            ].map((item, index) => (
              <motion.div
                variants={itemVariants}
                key={item.step}
                className="text-center"
              >
                <div className="relative mb-6">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-coral-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                  >
                    <item.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 sm:w-8 sm:h-8 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-md">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4"
          >
            <div className="text-center sm:text-left">
              <span className="inline-block px-3 py-1 bg-coral-100 text-coral-700 rounded-full text-sm font-semibold mb-2">
                🏠 Top Picks
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                Featured Rooms
              </h2>
              <p className="text-gray-600">Handpicked deals just for you</p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate('/recherche')}
              className="border-coral-500 text-coral-600 hover:bg-coral-50 whitespace-nowrap"
            >
              View All Rooms
            </Button>
          </motion.div>

          {loading ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  variants={itemVariants}
                  key={i}
                  className="h-64 sm:h-80 bg-gray-200 animate-pulse rounded-xl"
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {featuredRooms.map((room, index) => (
                <motion.div
                  key={room.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="relative"
                >
                  <RoomCard room={room} />
                  <div className="absolute top-3 right-3">
                    <div className="px-3 py-1 bg-coral-500 rounded-full text-xs font-semibold text-white shadow-md">
                      {index === 0 ? "🔥 Hot" : `⭐ ${index + 1}`}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-teal-600 to-coral-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Why Choose Us?
            </h2>
            <p className="text-teal-100 text-base sm:text-lg max-w-2xl mx-auto">
              Your trusted platform for finding a home in Benin
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {[
              { icon: Shield, title: "Safe & Verified", description: "All listings are thoroughly vetted" },
              { icon: Star, title: "Premium Quality", description: "Inspected rooms for top standards" },
              { icon: Users, title: "Vibrant Community", description: "Join thousands of happy renters" },
              { icon: MapPin, title: "Nationwide Reach", description: "Listings across all major cities" }
            ].map((feature, index) => (
              <motion.div
                variants={itemVariants}
                key={feature.title}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md"
                >
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-coral-300" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-teal-100 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Ready to Move In?
            </h2>
            <p className="text-gray-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Join Benin's largest rental community and find your dream home today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/recherche')}
                className="bg-coral-500 hover:bg-coral-600 text-white font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg shadow-lg"
              >
                <Search className="w-5 h-5 mr-2" />
                Find My Room
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-coral-400 text-coral-400 hover:bg-coral-400/10 px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg"
              >
                <Home className="w-5 h-5 mr-2" />
                Become a Landlord
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}