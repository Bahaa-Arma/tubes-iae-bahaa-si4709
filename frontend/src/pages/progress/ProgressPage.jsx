import { useState } from 'react';
import { useQuery, gql } from '@apollo/client';
import { useAuthStore } from '../../store/authStore';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PlusIcon } from '@heroicons/react/24/outline';
import AddProgressModal from '../../components/AddProgressModal';

const GET_PROGRES = gql`
  query GetProgresByUser($userId: Int!) {
    getProgresByUser(userId: $userId) {
      id
      tanggal
      beratBadan
      bodyFat
      bmi
      lingkarPinggang
    }
    getStatistikProgres(userId: $userId) {
      totalEntri
      beratTertinggi
      beratTerendah
      beratRataRata
      perubahanBerat
      bodyFatRataRata
    }
  }
`;

function ProgressPage() {
  const { user } = useAuthStore();
  const [showModal, setShowModal] = useState(false);
  
  // Validate userId is a number
  const userId = parseInt(user?.id);
  if (!userId || isNaN(userId)) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-600 mb-4">Session tidak valid. Silakan login ulang.</p>
          <a href="/login" className="btn-primary">Login</a>
        </div>
      </div>
    );
  }

  const { loading, error, data, refetch } = useQuery(GET_PROGRES, {
    variables: { userId }
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const stats = data?.getStatistikProgres;
  const progres = data?.getProgresByUser || [];

  const chartData = progres.slice().reverse().map(p => ({
    tanggal: new Date(p.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
    beratBadan: p.beratBadan,
    bodyFat: p.bodyFat
  }));

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Tracking Progres</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="btn btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="w-5 h-5" />
          <span>Tambah Progress</span>
        </button>
      </div>

      <AddProgressModal 
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        userId={userId}
        refetch={refetch}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <p className="text-sm text-gray-600">Total Entri</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.totalEntri || 0}</p>
        </div>

        <div className="card">
          <p className="text-sm text-gray-600">Berat Rata-rata</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {stats?.beratRataRata?.toFixed(1) || 0} kg
          </p>
        </div>

        <div className="card">
          <p className="text-sm text-gray-600">Perubahan Berat</p>
          <p className={`text-3xl font-bold mt-2 ${
            (stats?.perubahanBerat || 0) < 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {stats?.perubahanBerat > 0 ? '+' : ''}
            {stats?.perubahanBerat?.toFixed(1) || 0} kg
          </p>
        </div>

        <div className="card">
          <p className="text-sm text-gray-600">Body Fat Rata-rata</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {stats?.bodyFatRataRata?.toFixed(1) || 0}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Grafik Berat Badan</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tanggal" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="beratBadan" stroke="#0ea5e9" strokeWidth={2} name="Berat Badan (kg)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Grafik Body Fat</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tanggal" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="bodyFat" fill="#10b981" name="Body Fat (%)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Riwayat Progres</h2>
          <button className="btn-primary">+ Tambah Data</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Tanggal</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Berat Badan</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Body Fat</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">BMI</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Lingkar Pinggang</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {progres.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {new Date(p.tanggal).toLocaleDateString('id-ID', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800">
                    {p.beratBadan} kg
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {p.bodyFat}%
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {p.bmi?.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {p.lingkarPinggang} cm
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ProgressPage;
