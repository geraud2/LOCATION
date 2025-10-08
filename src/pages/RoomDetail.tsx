import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Wifi,
  Tv,
  Square,
  Car,
  Utensils,
  Bath,
  Bus,
  Star,
  User,
  MessageSquare,
  Heart,
  Share2,
  Mail,
  Calendar,
  Shield,
  CheckCircle,
  ArrowLeft,
  Download,
  Printer,
  X
} from 'lucide-react';

// COMPOSANTS CORRIGÉS AVEC TYPES PROPRES
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  disabled = false,
  className = '',
  ...props 
}: ButtonProps) => {
  const baseClasses = 'flex items-center justify-center font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-300',
    outline: 'border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 bg-white',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700'
  };
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  const widthClass = fullWidth ? 'w-full' : '';
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`;
  
  return (
    <button className={classes} onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const Modal = ({ isOpen, onClose, title, children, size = 'md' }: ModalProps) => {
  if (!isOpen) return null;
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`w-full ${sizeClasses[size]} bg-white rounded-2xl shadow-2xl`}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = ({ label, error, className = '', ...props }: InputProps) => {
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
};

// CONTEXTE AUTH SIMPLIFIÉ AVEC TYPE
interface AuthContextType {
  user: { id: string; email?: string } | null;
  loading: boolean;
}

const useAuth = (): AuthContextType => {
  return { 
    user: { id: '1', email: 'utilisateur@example.com' }, 
    loading: false 
  };
};

// Types pour TypeScript
interface Room {
  id: string;
  title: string;
  description: string;
  price: number;
  surface_area: number;
  address: string;
  has_wifi: boolean;
  has_tv: boolean;
  has_parking: boolean;
  has_kitchen: boolean;
  has_bathroom: boolean;
  near_transport: boolean;
  available: boolean;
  owner_id: string;
  images?: string[];
  city?: string;
}

interface Profile {
  id: string;
  full_name: string;
  email: string;
}

interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  user_id: string;
  profiles: Profile;
}

// DONNÉES MOCK POUR CORRECTION
const mockRoom: Room = {
  id: '1',
  title: 'Chambre spacieuse au centre-ville',
  description: 'Belle chambre meublée avec tout le confort moderne. Située au cœur de la ville, proche de tous les services.',
  price: 45000,
  surface_area: 25,
  address: 'Avenue Steinmetz, Cotonou',
  has_wifi: true,
  has_tv: true,
  has_parking: false,
  has_kitchen: true,
  has_bathroom: true,
  near_transport: true,
  available: true,
  owner_id: '1',
  images: [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80'
  ]
};

const mockOwner: Profile = {
  id: '1',
  full_name: 'Jean Dupont',
  email: 'jean.dupont@example.com'
};

const mockReviews: Review[] = [
  {
    id: '1',
    rating: 5,
    comment: 'Excellent séjour, propriétaire très arrangeant !',
    created_at: '2024-01-15',
    user_id: '2',
    profiles: { id: '2', full_name: 'Marie Martin', email: 'marie@example.com' }
  },
  {
    id: '2',
    rating: 4,
    comment: 'Très bon rapport qualité-prix, je recommande.',
    created_at: '2024-01-10',
    user_id: '3',
    profiles: { id: '3', full_name: 'Pierre Durand', email: 'pierre@example.com' }
  }
];

const mockSimilarRooms: Room[] = [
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
    available: true,
    owner_id: '2',
    images: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80']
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
    available: true,
    owner_id: '3',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80']
  }
];

export function RoomDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [room, setRoom] = useState<Room | null>(mockRoom);
  const [owner, setOwner] = useState<Profile | null>(mockOwner);
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [loading, setLoading] = useState(false);
  const [bookingModal, setBookingModal] = useState(false);
  const [reviewModal, setReviewModal] = useState(false);
  const [contactModal, setContactModal] = useState(false);
  const [shareModal, setShareModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [bookingData, setBookingData] = useState({
    startDate: '',
    endDate: '',
    message: '',
    guests: 1,
  });
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: '',
  });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [similarRooms, setSimilarRooms] = useState<Room[]>(mockSimilarRooms);

  // CORRECTION : Simulation du chargement des données
  useEffect(() => {
    if (id) {
      setLoading(true);
      // Simulation du chargement
      setTimeout(() => {
        setRoom(mockRoom);
        setOwner(mockOwner);
        setReviews(mockReviews);
        setSimilarRooms(mockSimilarRooms);
        setLoading(false);
      }, 1000);
    }
  }, [id]);

  const toggleFavorite = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setIsFavorite(!isFavorite);
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !room) {
      navigate('/login');
      return;
    }

    try {
      alert('Demande de réservation envoyée avec succès!');
      setBookingModal(false);
      setBookingData({ startDate: '', endDate: '', message: '', guests: 1 });
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Erreur lors de la réservation');
    }
  };

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !room) {
      navigate('/login');
      return;
    }

    try {
      alert('Avis ajouté avec succès!');
      setReviewModal(false);
      setReviewData({ rating: 5, comment: '' });
      // Recharger les avis
      const newReview: Review = {
        id: '3',
        rating: reviewData.rating,
        comment: reviewData.comment,
        created_at: new Date().toISOString(),
        user_id: user.id,
        profiles: { id: user.id, full_name: 'Vous', email: user.email || '' }
      };
      setReviews([...mockReviews, newReview]);
    } catch (error) {
      console.error('Error creating review:', error);
      alert('Erreur lors de l\'ajout de l\'avis');
    }
  };

  const shareRoom = async () => {
    const shareUrl = `${window.location.origin}/chambre/${id}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: room?.title,
          text: room?.description,
          url: shareUrl,
        });
      } catch (error) {
        console.error('Error sharing:', error);
        setShareModal(true);
      }
    } else {
      setShareModal(true);
    }
  };

  const downloadDetails = () => {
    if (!room || !owner) return;

    const roomDetails = `
      ${room.title}
      ${room.price} FCFA/mois
      ${room.address}
      
      Description: ${room.description}
      Superficie: ${room.surface_area}m²
      
      Contact: ${owner.full_name}
      Email: ${owner.email || 'Non renseigné'}
    `;
    
    const blob = new Blob([roomDetails], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `details-${room.title.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const printDetails = () => {
    window.print();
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

  if (!room) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Chambre non trouvée</p>
          <Button onClick={() => navigate('/')} className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  const images = room.images && room.images.length > 0
    ? room.images
    : ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'];

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const amenities = [
    { icon: Wifi, label: 'Wi-Fi', available: room.has_wifi },
    { icon: Tv, label: 'TV', available: room.has_tv },
    { icon: Car, label: 'Parking', available: room.has_parking },
    { icon: Utensils, label: 'Cuisine', available: room.has_kitchen },
    { icon: Bath, label: 'Salle de bain', available: room.has_bathroom },
    { icon: Bus, label: 'Transport proche', available: room.near_transport },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="outline" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={shareRoom}>
                <Share2 className="w-4 h-4 mr-2" />
                Partager
              </Button>
              <Button variant="outline" onClick={toggleFavorite}>
                <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                {isFavorite ? 'Favori' : 'Favoris'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
              <div className="relative h-96 bg-gray-900">
                <img
                  src={images[currentImageIndex]}
                  alt={room.title}
                  className="w-full h-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-all"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-all rotate-180"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-all ${
                            index === currentImageIndex ? 'bg-white scale-125' : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">{room.title}</h1>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-5 h-5" />
                        <span>{room.address}</span>
                      </div>
                      {reviews.length > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{averageRating.toFixed(1)}</span>
                          <span className="text-gray-500">({reviews.length} avis)</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <Square className="w-6 h-6 text-blue-600 mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{room.surface_area}m²</div>
                    <div className="text-sm text-gray-600">Superficie</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <User className="w-6 h-6 text-blue-600 mb-2" />
                    <div className="text-lg font-semibold text-gray-900">{owner?.full_name || 'Propriétaire'}</div>
                    <div className="text-sm text-gray-600">Contact</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                      room.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {room.available ? 'Disponible' : 'Non disponible'}
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
                  <p className="text-gray-600 leading-relaxed">{room.description}</p>
                </div>

                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Équipements</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {amenities.map((amenity) => (
                      <div
                        key={amenity.label}
                        className={`flex items-center gap-3 p-3 rounded-lg ${
                          amenity.available ? 'bg-blue-50 text-blue-900' : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <amenity.icon className="w-5 h-5" />
                        <span className="font-medium">{amenity.label}</span>
                        {amenity.available && <CheckCircle className="w-4 h-4 ml-auto text-green-500" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions supplémentaires */}
                <div className="flex gap-4 mb-6">
                  <Button
                    size="lg"
                    onClick={() => setBookingModal(true)}
                    disabled={!room.available}
                    className="flex-1"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Réserver maintenant
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setContactModal(true)}
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Contacter
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={downloadDetails}>
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger
                  </Button>
                  <Button variant="outline" onClick={printDetails}>
                    <Printer className="w-4 h-4 mr-2" />
                    Imprimer
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setReviewModal(true)}
                    disabled={!user}
                    className="ml-auto"
                  >
                    <Star className="w-4 h-4 mr-2" />
                    Laisser un avis
                  </Button>
                </div>
              </div>
            </div>

            {/* Avis */}
            {reviews.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Avis ({reviews.length})
                </h2>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="font-semibold text-gray-900">{review.profiles.full_name}</div>
                          <div className="text-sm text-gray-500">
                            {new Date(review.created_at).toLocaleDateString('fr-FR')}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Carte de prix et réservation */}
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-blue-600">{room.price.toLocaleString()} FCFA</div>
                <div className="text-gray-500">par mois</div>
              </div>
              
              <div className="space-y-4">
                <Button
                  size="lg"
                  onClick={() => setBookingModal(true)}
                  disabled={!room.available}
                  fullWidth
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Réserver maintenant
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => setContactModal(true)}
                  fullWidth
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Contacter le propriétaire
                </Button>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={toggleFavorite} fullWidth>
                    <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                    {isFavorite ? 'Favori' : 'Favoris'}
                  </Button>
                  <Button variant="outline" onClick={shareRoom} fullWidth>
                    <Share2 className="w-4 h-4 mr-2" />
                    Partager
                  </Button>
                </div>
              </div>

              {/* Informations de sécurité */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="font-semibold text-green-800">Réservation sécurisée</span>
                </div>
                <p className="text-sm text-green-700">
                  Paiement sécurisé et protection des données
                </p>
              </div>
            </div>

            {/* Chambres similaires */}
            {similarRooms.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Chambres similaires
                </h3>
                <div className="space-y-4">
                  {similarRooms.map((similarRoom) => (
                    <div
                      key={similarRoom.id}
                      className="flex gap-3 p-3 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors"
                      onClick={() => navigate(`/chambre/${similarRoom.id}`)}
                    >
                      <img
                        src={similarRoom.images?.[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'}
                        alt={similarRoom.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{similarRoom.title}</div>
                        <div className="text-sm text-gray-600">{similarRoom.price.toLocaleString()} FCFA/mois</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={bookingModal} onClose={() => setBookingModal(false)} title="Réserver cette chambre">
        <form onSubmit={handleBooking} className="space-y-4">
          <Input
            type="date"
            label="Date de début"
            value={bookingData.startDate}
            onChange={(e) => setBookingData({ ...bookingData, startDate: e.target.value })}
            required
          />
          <Input
            type="date"
            label="Date de fin"
            value={bookingData.endDate}
            onChange={(e) => setBookingData({ ...bookingData, endDate: e.target.value })}
            required
          />
          <Input
            type="number"
            label="Nombre de personnes"
            value={bookingData.guests}
            onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) || 1 })}
            min="1"
            max="4"
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message pour le propriétaire
            </label>
            <textarea
              value={bookingData.message}
              onChange={(e) => setBookingData({ ...bookingData, message: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder="Présentez-vous et expliquez votre demande..."
            />
          </div>
          <Button type="submit" fullWidth size="lg">
            Envoyer la demande
          </Button>
        </form>
      </Modal>

      <Modal isOpen={reviewModal} onClose={() => setReviewModal(false)} title="Laisser un avis">
        <form onSubmit={handleReview} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Note
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setReviewData({ ...reviewData, rating })}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      rating <= reviewData.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Commentaire
            </label>
            <textarea
              value={reviewData.comment}
              onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder="Partagez votre expérience..."
              required
            />
          </div>
          <Button type="submit" fullWidth size="lg">
            Publier l'avis
          </Button>
        </form>
      </Modal>

      <Modal isOpen={contactModal} onClose={() => setContactModal(false)} title="Contacter le propriétaire">
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">{owner?.full_name}</h4>
            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="w-4 h-4" />
              <span>{owner?.email}</span>
            </div>
          </div>
          <Button
            variant="outline"
            fullWidth
            onClick={() => {
              if (owner?.email) {
                window.open(`mailto:${owner.email}?subject=Demande d'information - ${room.title}`);
              }
            }}
          >
            <Mail className="w-4 h-4 mr-2" />
            Envoyer un email
          </Button>
        </div>
      </Modal>

      <Modal isOpen={shareModal} onClose={() => setShareModal(false)} title="Partager cette annonce">
        <div className="space-y-3">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Lien de partage</label>
            <input
              type="text"
              value={`${window.location.origin}/chambre/${id}`}
              readOnly
              onFocus={(e) => e.target.select()}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            />
          </div>
          <Button
            fullWidth
            onClick={() => {
              navigator.clipboard.writeText(`${window.location.origin}/chambre/${id}`);
              alert('Lien copié dans le presse-papier!');
            }}
          >
            Copier le lien
          </Button>
        </div>
      </Modal>
    </div>
  );
}