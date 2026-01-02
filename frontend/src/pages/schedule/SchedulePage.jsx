import { useState, useEffect } from 'react';
import { XMarkIcon, CalendarIcon, ClockIcon } from '@heroicons/react/24/outline';
import { useAuthStore } from '../../store/authStore';
import axios from 'axios';

function SchedulePage() {
  const { user } = useAuthStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'workout' or 'diet'
  const [loading, setLoading] = useState(true);
  const [workoutSchedules, setWorkoutSchedules] = useState([]);
  const [dietSchedules, setDietSchedules] = useState([]);
  const [formData, setFormData] = useState({
    hari: '',
    waktu: '',
    keterangan: ''
  });

  const fetchSchedules = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [workoutRes, dietRes] = await Promise.all([
        axios.get(
          `${import.meta.env.VITE_API_SCHEDULE_SERVICE}/jadwal-latihan/user/${user.id}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        ),
        axios.get(
          `${import.meta.env.VITE_API_SCHEDULE_SERVICE}/jadwal-diet/user/${user.id}`,
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        )
      ]);

      setWorkoutSchedules(workoutRes.data.sukses ? workoutRes.data.data : []);
      setDietSchedules(dietRes.data.sukses ? dietRes.data.data : []);
    } catch (error) {
      console.error('Error fetching schedules:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, [user]);

  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long' });
  const todayWorkouts = workoutSchedules.filter(s => s.hari === today);
  const todayDiets = dietSchedules.filter(s => s.hari === today);

  const daysOfWeek = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Jadwal Latihan & Diet</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Jadwal Hari Ini ({today})</h2>
            {loading ? (
              <p className="text-gray-500 text-center py-8">Memuat jadwal...</p>
            ) : todayWorkouts.length === 0 && todayDiets.length === 0 ? (
              <div className="text-center py-12">
                <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 mb-4">Belum ada jadwal untuk hari ini</p>
                <button 
                  onClick={() => { setModalType('workout'); setShowAddModal(true); }}
                  className="btn-primary"
                >
                  Buat Jadwal
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {todayWorkouts.map((schedule) => (
                  <div key={`workout-${schedule.id}`} className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {schedule.keterangan || 'Workout Session'}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1 flex items-center">
                          <ClockIcon className="w-4 h-4 mr-1" />
                          {schedule.waktu || 'Belum dijadwalkan'}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-orange-200 text-orange-800 text-xs font-medium rounded-full">
                        {schedule.status || 'Terjadwal'}
                      </span>
                    </div>
                  </div>
                ))}

                {todayDiets.map((schedule) => (
                  <div key={`diet-${schedule.id}`} className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {schedule.keterangan || 'Meal Time'}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1 flex items-center">
                          <ClockIcon className="w-4 h-4 mr-1" />
                          {schedule.waktuMakan || 'Belum dijadwalkan'}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-green-200 text-green-800 text-xs font-medium rounded-full">
                        Diet
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Minggu Ini</h2>
            <div className="space-y-2">
              {daysOfWeek.map((hari) => {
                const workoutCount = workoutSchedules.filter(s => s.hari === hari).length;
                const dietCount = dietSchedules.filter(s => s.hari === hari).length;
                return (
                  <div key={hari} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-800">{hari}</span>
                    <div className="flex items-center space-x-2">
                      {workoutCount > 0 && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">
                          {workoutCount} Workout
                        </span>
                      )}
                      {dietCount > 0 && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                          {dietCount} Diet
                        </span>
                      )}
                      {workoutCount === 0 && dietCount === 0 && (
                        <span className="text-xs text-gray-400">Tidak ada jadwal</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Add</h2>
            <div className="space-y-2">
              <button 
                onClick={() => { setModalType('workout'); setShowAddModal(true); }}
                className="w-full btn-secondary text-left"
              >
                + Jadwal Workout
              </button>
              <button 
                onClick={() => { setModalType('diet'); setShowAddModal(true); }}
                className="w-full btn-secondary text-left"
              >
                + Jadwal Diet
              </button>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Tambah Jadwal {modalType === 'workout' ? 'Workout' : 'Diet'}
              </h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                const endpoint = modalType === 'workout' ? 'jadwal-latihan' : 'jadwal-diet';
                const payload = modalType === 'workout' 
                  ? {
                      userId: parseInt(user?.id),
                      programId: 1,
                      hari: formData.hari,
                      waktu: formData.waktu,
                      status: 'terjadwal',
                      keterangan: formData.keterangan
                    }
                  : {
                      userId: parseInt(user?.id),
                      programId: 1,
                      hari: formData.hari,
                      waktuMakan: formData.waktu,
                      keterangan: formData.keterangan
                    };

                await axios.post(
                  `${import.meta.env.VITE_API_SCHEDULE_SERVICE}/${endpoint}`,
                  payload,
                  { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
                );
                alert('Jadwal berhasil ditambahkan!');
                setShowAddModal(false);
                setFormData({ hari: '', waktu: '', keterangan: '' });
                fetchSchedules(); // Refresh data
              } catch (error) {
                alert(error.response?.data?.message || 'Gagal menambahkan jadwal');
              }
            }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hari <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.hari}
                  onChange={(e) => setFormData({ ...formData, hari: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Pilih Hari</option>
                  <option value="Senin">Senin</option>
                  <option value="Selasa">Selasa</option>
                  <option value="Rabu">Rabu</option>
                  <option value="Kamis">Kamis</option>
                  <option value="Jumat">Jumat</option>
                  <option value="Sabtu">Sabtu</option>
                  <option value="Minggu">Minggu</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Waktu <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={formData.waktu}
                  onChange={(e) => setFormData({ ...formData, waktu: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keterangan
                </label>
                <textarea
                  value={formData.keterangan}
                  onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                  className="input-field"
                  rows="3"
                  placeholder={modalType === 'workout' ? 'Contoh: Push workout, Upper body' : 'Contoh: Sarapan tinggi protein'}
                />
              </div>

              <div className="flex space-x-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 btn-secondary">
                  Batal
                </button>
                <button type="submit" className="flex-1 btn-primary">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SchedulePage;
