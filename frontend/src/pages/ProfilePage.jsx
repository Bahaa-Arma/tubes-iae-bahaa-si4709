import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import axios from 'axios';

function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nama: user?.nama || '',
    email: user?.email || '',
    nomorTelepon: user?.nomorTelepon || '',
    tanggalLahir: user?.tanggalLahir || '',
    jenisKelamin: user?.jenisKelamin || '',
    tinggi: user?.tinggi || '',
    berat: user?.berat || '',
    tujuanFitness: user?.tujuanFitness || ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    setFormData({
      nama: user?.nama || '',
      email: user?.email || '',
      nomorTelepon: user?.nomorTelepon || '',
      tanggalLahir: user?.tanggalLahir || '',
      jenisKelamin: user?.jenisKelamin || '',
      tinggi: user?.tinggi || '',
      berat: user?.berat || '',
      tujuanFitness: user?.tujuanFitness || ''
    });
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_USER_SERVICE}/profile`,
        formData,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      if (response.data.success) {
        setUser(response.data.data);
        setIsEditing(false);
        alert('Profile berhasil diupdate!');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal update profile');
    }
    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Profile Saya</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
            {user?.nama?.charAt(0).toUpperCase() || 'U'}
          </div>
          <h2 className="text-2xl font-bold text-gray-800">{user?.nama}</h2>
          <p className="text-gray-600 mt-1">{user?.email}</p>
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full mt-4">
            {user?.role || 'User'}
          </span>
        </div>

        <div className="lg:col-span-2 card">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Informasi Personal</h2>
            {!isEditing ? (
              <button onClick={() => setIsEditing(true)} className="btn btn-primary">
                Edit Profile
              </button>
            ) : (
              <div className="space-x-2">
                <button 
                  type="button"
                  onClick={handleSubmit} 
                  disabled={loading} 
                  className="btn btn-primary"
                >
                  {loading ? 'Menyimpan...' : 'Simpan'}
                </button>
                <button 
                  type="button"
                  onClick={() => {
                    setFormData({
                      nama: user?.nama || '',
                      email: user?.email || '',
                      nomorTelepon: user?.nomorTelepon || '',
                      tanggalLahir: user?.tanggalLahir || '',
                      jenisKelamin: user?.jenisKelamin || '',
                      tinggi: user?.tinggi || '',
                      berat: user?.berat || '',
                      tujuanFitness: user?.tujuanFitness || ''
                    });
                    setIsEditing(false);
                  }} 
                  className="btn btn-secondary"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={user?.nama || ''}
                className="input-field"
                readOnly
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={user?.email || ''}
                className="input-field"
                readOnly
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Telepon
              </label>
              <input
                type="tel"
                name="nomorTelepon"
                value={isEditing ? formData.nomorTelepon : user?.nomorTelepon || ''}
                onChange={handleChange}
                placeholder="08xxxxxxxxxx"
                className="input-field"
                disabled={!isEditing}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal Lahir
              </label>
              <input
                type="date"
                name="tanggalLahir"
                value={isEditing ? formData.tanggalLahir : user?.tanggalLahir || ''}
                onChange={handleChange}
                className="input-field"
                disabled={!isEditing}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jenis Kelamin
              </label>
              <select 
                name="jenisKelamin"
                className="input-field" 
                value={isEditing ? formData.jenisKelamin : user?.jenisKelamin || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Pilih</option>
                <option value="pria">Pria</option>
                <option value="wanita">Wanita</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tinggi Badan (cm)
              </label>
              <input
                type="number"
                name="tinggi"
                value={isEditing ? formData.tinggi : user?.tinggi || ''}
                onChange={handleChange}
                placeholder="170"
                className="input-field"
                disabled={!isEditing}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Berat Badan (kg)
              </label>
              <input
                type="number"
                name="berat"
                value={isEditing ? formData.berat : user?.berat || ''}
                onChange={handleChange}
                placeholder="70"
                className="input-field"
                disabled={!isEditing}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tujuan Fitness
              </label>
              <select 
                name="tujuanFitness"
                className="input-field" 
                value={isEditing ? formData.tujuanFitness : user?.tujuanFitness || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Pilih tujuan</option>
                <option value="menurunkan_berat">Menurunkan Berat Badan</option>
                <option value="menambah_massa">Menambah Massa Otot</option>
                <option value="maintenance">Maintenance</option>
                <option value="meningkatkan_stamina">Meningkatkan Stamina</option>
              </select>
            </div>
          </form>

          <div className="mt-6 flex justify-end space-x-4">
            <button className="btn-secondary">Batal</button>
            <button className="btn-primary">Simpan Perubahan</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
