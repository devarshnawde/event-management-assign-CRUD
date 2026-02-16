import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, PlusCircle, LogOut } from 'lucide-react';

const Layout = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user')) || null; // Replace with actual authentication logic
  const location = useLocation();

  const logout = () => {
    // Implement logout functionality
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  const navigation = [
    { name: 'Add User', href: '/add/user', icon: LayoutDashboard , isAdminAccess: true },
    { name: 'Add Event', href: '/add/event', icon: CheckSquare , isAdminAccess: true },
    { name: 'Events', href: '/events', icon: PlusCircle ,  isAdminAccess: false },
    { name: 'Users', href: '/users', icon: PlusCircle ,  isAdminAccess: true  },
    { name: 'My Bookings', href: '/mybookings', icon: PlusCircle ,  isAdminAccess: false  },
    
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-bold text-indigo-600">Event Manager</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => {
            if(item.isAdminAccess && user?.isAdmin !== true){
                console.log('Skipping item for non-admin user:', item.name , user?.isAdmin);
              return null;
            }
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                  ${isActive}
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-700 hover:bg-gray-100'
                `}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center mb-4 px-4">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              {user?.name?.[0].toUpperCase()}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">{user?.firstName}</p>
              <p className="text-xs text-gray-500 truncate w-32">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:hidden">
          <span className="text-xl font-bold text-indigo-600">Event Manager</span>
          <button
           onClick={logout}
           className="text-gray-500">
            <LogOut className="w-6 h-6" />
          </button>
        </header>
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
