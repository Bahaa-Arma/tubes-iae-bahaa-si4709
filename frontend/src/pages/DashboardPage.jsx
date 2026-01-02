import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';
import { useQuery, gql } from '@apollo/client';
import axios from 'axios';
import { 
  FireIcon, 
  CakeIcon, 
  CalendarIcon, 
  ChartBarIcon 
} from '@heroicons/react/24/outline';

const GET_PROGRESS = gql`
  query GetProgresByUser($userId: Int!) {
    getProgresByUser(userId: $userId) {
      id
      tanggal
      beratBadan
      bodyFat
    }
  }
`;

function DashboardPage() {
  const { user } = useAuthStore();
  const [schedules, setSchedules] = useState([]);
  const [loadingSchedules, setLoadingSchedules] = useState(true);

  const { data: progressData, loading: loadingProgress } = useQuery(GET_PROGRESS, {
    variables: { userId: parseInt(user?.id) },
    skip: !user?.id
  });

  useEffect(() => {
    const fetchSchedules = async () => {
      if (!user?.id) return;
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

        const today = new Date().toLocaleDateString('id-ID', { weekday: 'long' });
        const workoutToday = workoutRes.data.sukses 
          ? workoutRes.data.data.filter(s => s.hari === today)
          : [];
        const dietToday = dietRes.data.sukses 
          ? dietRes.data.data.filter(s => s.hari === today)
          : [];

        setSchedules([...workoutToday, ...dietToday]);
      } catch (error) {
        console.error('Error fetching schedules:', error);
      } finally {
        setLoadingSchedules(false);
      }
    };

    fetchSchedules();
  }, [user]);

  const progressCount = progressData?.getProgresByUser?.length || 0;
  const latestProgress = progressData?.getProgresByUser?.[0];
  const previousProgress = progressData?.getProgresByUser?.[1];

  const stats = [
    { 
      label: 'Program Workout', 
      value: '0', 
      icon: FireIcon, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      link: '/workout'
    },
    { 
      label: 'Program Diet', 
      value: '0', 
      icon: CakeIcon, 
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      link: '/diet'
    },
    { 
      label: 'Jadwal Hari Ini', 
      value: schedules.length.toString(), 
      icon: CalendarIcon, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/schedule'
    },
    { 
      label: 'Progres Tercatat', 
      value: progressCount.toString(), 
      icon: ChartBarIcon, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      link: '/progress'
    },
  ];

  const quickActions = [
    { title: 'Mulai Workout', link: '/workout', color: 'bg-orange-500' },
    { title: 'Lihat Diet Plan', link: '/diet', color: 'bg-green-500' },
    { title: 'Buat Jadwal', link: '/schedule', color: 'bg-blue-500' },
    { title: 'Catat Progres', link: '/progress', color: 'bg-purple-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Halo, {user?.nama}! 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Selamat datang kembali di dashboard Anda
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link key={index} to={stat.link} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-4 rounded-full ${stat.bgColor}`}>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className={`${action.color} text-white p-4 rounded-lg hover:opacity-90 transition-opacity text-center font-medium`}
              >
                {action.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Jadwal Hari Ini
          </h2>
          {loadingSchedules ? (
            <p className="text-gray-500 text-center py-8">Memuat jadwal...</p>
          ) : schedules.length > 0 ? (
            <div className="space-y-3">
              {schedules.slice(0, 2).map((schedule, idx) => (
                <div key={idx} className={`flex items-center justify-between p-3 ${schedule.waktu ? 'bg-orange-50' : 'bg-green-50'} rounded-lg`}>
                  <div>
                    <p className="font-medium text-gray-800">
                      {schedule.keterangan || (schedule.waktu ? 'Workout' : 'Diet')}
                    </p>
                    <p className="text-sm text-gray-600">
                      {schedule.waktu || schedule.waktuMakan || 'Belum dijadwalkan'}
                    </p>
                  </div>
                  <span className={`px-3 py-1 ${schedule.waktu ? 'bg-orange-200 text-orange-800' : 'bg-green-200 text-green-800'} text-xs font-medium rounded-full`}>
                    {schedule.waktu ? 'Workout' : 'Diet'}
                  </span>
                </div>
              ))}
              <Link 
                to="/schedule"
                className="block text-center text-primary-600 hover:text-primary-700 font-medium mt-4"
              >
                Lihat Semua Jadwal →
              </Link>
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-4">Belum ada jadwal hari ini</p>
              <Link 
                to="/schedule"
                className="btn-primary inline-block"
              >
                Buat Jadwal
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Progres Terbaru
        </h2>
        {loadingProgress ? (
          <p className="text-gray-500 text-center py-8">Memuat progres...</p>
        ) : latestProgress ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800">Berat Badan</p>
                <p className="text-sm text-gray-600">
                  {new Date(latestProgress.tanggal).toLocaleDateString('id-ID', { 
                    day: 'numeric', 
                    month: 'short', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800">{latestProgress.beratBadan} kg</p>
                {previousProgress && (
                  <p className={`text-sm ${latestProgress.beratBadan < previousProgress.beratBadan ? 'text-green-600' : 'text-red-600'}`}>
                    {latestProgress.beratBadan < previousProgress.beratBadan ? '-' : '+'}
                    {Math.abs(latestProgress.beratBadan - previousProgress.beratBadan).toFixed(1)} kg
                  </p>
                )}
              </div>
            </div>
            
            {latestProgress.bodyFat && (
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">Body Fat</p>
                  <p className="text-sm text-gray-600">
                    {new Date(latestProgress.tanggal).toLocaleDateString('id-ID', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">{latestProgress.bodyFat}%</p>
                  {previousProgress?.bodyFat && (
                    <p className={`text-sm ${latestProgress.bodyFat < previousProgress.bodyFat ? 'text-green-600' : 'text-red-600'}`}>
                      {latestProgress.bodyFat < previousProgress.bodyFat ? '-' : '+'}
                      {Math.abs(latestProgress.bodyFat - previousProgress.bodyFat).toFixed(1)}%
                    </p>
                  )}
                </div>
              </div>
            )}

            <Link 
              to="/progress"
              className="block text-center text-primary-600 hover:text-primary-700 font-medium mt-4"
            >
              Lihat Detail Progres →
            </Link>
          </div>
        ) : (
          <div className="text-center py-8">
            <ChartBarIcon className="w-16 h-16 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 mb-4">Belum ada progres tercatat</p>
            <Link 
              to="/progress"
              className="btn-primary inline-block"
            >
              Catat Progres Pertama
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
