import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { BellIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

function Header() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200">
      <div className="flex items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Selamat datang, {user?.nama || 'User'}!
        </h2>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
          <BellIcon className="w-6 h-6" />
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5 mr-2" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
