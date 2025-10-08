import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { supabase, Room } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { RoomCard } from '../components/RoomCard';

export function Dashboard() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [neighborhoods, setNeighborhoods] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    neighborhood_id: '',
    title: '',
    description: '',
    price: '',
    surface_area: '',
    address: '',
    has_wifi: false,
    has_tv: false,
    has_parking: false,
    has_kitchen: false,
    has_bathroom: false,
    near_transport: false,
    available: true,
  });

  useEffect(() => {
    if (!user || !profile?.is_owner) {
      navigate('/');
      return;
    }
    fetchRooms();
    fetchNeighborhoods();
  }, [user, profile]);

  const fetchRooms = async () => {
    if (!user) return;
    try {
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) setRooms(data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchNeighborhoods = async () => {
    try {
      const { data } = await supabase.from('neighborhoods').select('*').order('name');
      if (data) setNeighborhoods(data);
    } catch (error) {
      console.error('Error fetching neighborhoods:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const roomData = {
        ...formData,
        owner_id: user.id,
        price: parseFloat(formData.price),
        surface_area: parseFloat(formData.surface_area),
      };

      if (editingRoom) {
        const { error } = await supabase
          .from('rooms')
          .update(roomData)
          .eq('id', editingRoom.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('rooms').insert(roomData);
        if (error) throw error;
      }

      setModalOpen(false);
      setEditingRoom(null);
      resetForm();
      fetchRooms();
      alert(editingRoom ? 'Chambre modifiée avec succès!' : 'Chambre ajoutée avec succès!');
    } catch (error) {
      console.error('Error saving room:', error);
      alert('Erreur lors de l\'enregistrement');
    }
  };

  const handleEdit = (room: Room) => {
    setEditingRoom(room);
    setFormData({
      neighborhood_id: room.neighborhood_id,
      title: room.title,
      description: room.description,
      price: room.price.toString(),
      surface_area: room.surface_area.toString(),
      address: room.address,
      has_wifi: room.has_wifi,
      has_tv: room.has_tv,
      has_parking: room.has_parking,
      has_kitchen: room.has_kitchen,
      has_bathroom: room.has_bathroom,
      near_transport: room.near_transport,
      available: room.available,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette chambre ?')) return;

    try {
      const { error } = await supabase.from('rooms').delete().eq('id', id);
      if (error) throw error;
      fetchRooms();
      alert('Chambre supprimée avec succès!');
    } catch (error) {
      console.error('Error deleting room:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const resetForm = () => {
    setFormData({
      neighborhood_id: '',
      title: '',
      description: '',
      price: '',
      surface_area: '',
      address: '',
      has_wifi: false,
      has_tv: false,
      has_parking: false,
      has_kitchen: false,
      has_bathroom: false,
      near_transport: false,
      available: true,
    });
  };

  const openNewRoomModal = () => {
    setEditingRoom(null);
    resetForm();
    setModalOpen(true);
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Mes annonces</h1>
              <p className="text-gray-600">Gérez vos chambres et annonces</p>
            </div>
            <Button size="lg" onClick={openNewRoomModal}>
              <Plus className="w-5 h-5 mr-2" />
              Nouvelle annonce
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {rooms.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">Vous n'avez pas encore d'annonces</p>
            <Button onClick={openNewRoomModal}>
              <Plus className="w-5 h-5 mr-2" />
              Créer ma première annonce
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="relative group">
                <RoomCard room={room} />
                <div className="absolute top-3 left-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => navigate(`/chambre/${room.id}`)}
                    className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Eye className="w-4 h-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleEdit(room)}
                    className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Edit className="w-4 h-4 text-green-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(room.id)}
                    className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingRoom(null);
          resetForm();
        }}
        title={editingRoom ? 'Modifier la chambre' : 'Nouvelle chambre'}
        maxWidth="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Quartier</label>
              <select
                value={formData.neighborhood_id}
                onChange={(e) => setFormData({ ...formData, neighborhood_id: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Sélectionner un quartier</option>
                {neighborhoods.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.name} - {n.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <Input
                type="text"
                label="Titre"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="Belle chambre lumineuse..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                required
                placeholder="Décrivez votre chambre..."
              />
            </div>

            <Input
              type="number"
              label="Prix (€/mois)"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              min="0"
              step="0.01"
            />

            <Input
              type="number"
              label="Superficie (m²)"
              value={formData.surface_area}
              onChange={(e) => setFormData({ ...formData, surface_area: e.target.value })}
              required
              min="0"
              step="0.01"
            />

            <div className="md:col-span-2">
              <Input
                type="text"
                label="Adresse"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
                placeholder="123 Rue Example, Ville"
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Équipements</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { key: 'has_wifi', label: 'Wi-Fi' },
                { key: 'has_tv', label: 'TV' },
                { key: 'has_parking', label: 'Parking' },
                { key: 'has_kitchen', label: 'Cuisine' },
                { key: 'has_bathroom', label: 'Salle de bain' },
                { key: 'near_transport', label: 'Transport proche' },
              ].map((item) => (
                <label key={item.key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData[item.key as keyof typeof formData] as boolean}
                    onChange={(e) =>
                      setFormData({ ...formData, [item.key]: e.target.checked })
                    }
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.available}
              onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <span className="text-gray-700 font-medium">Disponible à la location</span>
          </label>

          <div className="flex gap-3 pt-4">
            <Button type="submit" fullWidth size="lg">
              {editingRoom ? 'Enregistrer les modifications' : 'Créer l\'annonce'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setModalOpen(false);
                setEditingRoom(null);
                resetForm();
              }}
              fullWidth
              size="lg"
            >
              Annuler
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
