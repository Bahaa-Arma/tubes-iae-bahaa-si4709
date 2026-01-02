import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  FireIcon, 
  CakeIcon, 
  CalendarIcon, 
  ChartBarIcon, 
  CreditCardIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const menuItems = [
  { path: '/', icon: HomeIcon, label: 'Dashboard' },
  { path: '/workout', icon: FireIcon, label: 'Workout' },
  { path: '/diet', icon: CakeIcon, label: 'Diet' },
  { path: '/schedule', icon: CalendarIcon, label: 'Jadwal' },
  { path: '/progress', icon: ChartBarIcon, label: 'Progres' },
  { path: '/subscription', icon: CreditCardIcon, label: 'Membership' },
  { path: '/profile', icon: UserIcon, label: 'Profile' },
];

function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200">
      <div className="flex items-center justify-center h-16 border-b border-gray-200">
        <h1 className="text-xl font-bold text-primary-600">Gym Planner</h1>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors ${
                isActive ? 'bg-primary-50 text-primary-600 border-r-4 border-primary-600' : ''
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default Sidebar;
