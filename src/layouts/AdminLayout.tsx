import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/authContext';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    // Get admin name from local storage
    const userDataStr = localStorage.getItem('userData');
    if (userDataStr) {
      try {
        const data = JSON.parse(userDataStr);
        if (data.name) setAdminName(data.name);
      } catch (e) {}
    }

    // Fetch some recent orders for the right sidebar
    const fetchRecentOrders = async () => {
      try {
        const res = await api.orders.getAll();
        if (res.success && res.data) {
          // Sort by latest and take top 4
          const sorted = res.data.sort((a, b) => {
            return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
          }).slice(0, 4);
          setRecentOrders(sorted);
        }
      } catch (e) {
        console.error("Error fetching recent orders for sidebar", e);
      }
    };
    fetchRecentOrders();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', exact: true, icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    ) },
    { name: 'Người dùng', path: '/admin/users', exact: false, icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    ) },
    { name: 'Đơn hàng', path: '/admin/orders', exact: false, icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
    ) },
    { name: 'Sản phẩm', path: '/admin/products', exact: false, icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
    ) },
  ];

  return (
    <div className="flex h-screen bg-[#f8f9fa] font-sans text-gray-800 overflow-hidden">
      {/* 1. Left Sidebar */}
      <aside className="w-64 bg-white shadow-[2px_0_10px_rgba(0,0,0,0.02)] flex flex-col z-20">
        {/* Logo */}
        <div className="h-20 flex items-center px-8 border-b border-gray-100 mb-4">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </div>
            <span className="text-xl font-bold tracking-tight">Nano Admin</span>
          </Link>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-4 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = item.exact 
                ? location.pathname === item.path 
                : location.pathname.startsWith(item.path);
                
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 font-medium ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 shadow-sm' 
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <span className={isActive ? 'text-blue-600' : 'text-gray-400'}>{item.icon}</span>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Actions */}
        <div className="p-6">
          <div className="bg-gray-50 rounded-2xl p-5 mb-4 text-center">
            <h4 className="font-semibold text-gray-900 text-sm mb-1">Cửa hàng</h4>
            <p className="text-xs text-gray-500 mb-3">Xem giao diện khách hàng</p>
            <Link to="/" target="_blank" className="inline-block w-full py-2 bg-blue-100 text-blue-600 text-sm font-medium rounded-xl hover:bg-blue-200 transition-colors">
              Đến cửa hàng
            </Link>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto px-8 py-8 custom-scrollbar">
          <Outlet />
        </div>
      </main>

      {/* 3. Right Sidebar */}
      <aside className="w-80 bg-white shadow-[-2px_0_10px_rgba(0,0,0,0.02)] flex flex-col z-20 overflow-y-auto custom-scrollbar">
        {/* Profile Section */}
        <div className="p-8 pb-4 flex flex-col items-center border-b border-gray-100">
          <div className="relative">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
              alt="Admin Profile" 
              className="w-20 h-20 rounded-full bg-blue-50 border-4 border-white shadow-md mb-3"
            />
            <div className="absolute bottom-3 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <h3 className="font-bold text-lg text-gray-900">{adminName}</h3>
          <p className="text-gray-400 text-sm mb-5">@quản_trị_viên</p>
          
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="15" rx="2" ry="2"/><path d="M12 17v4"/><path d="M8 21h8"/></svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
            </button>
          </div>
        </div>

        {/* Activity / Recent Orders */}
        <div className="flex-1 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-semibold text-gray-800 text-sm">Đơn hàng mới</h4>
            <span className="text-xs font-medium text-blue-600 cursor-pointer hover:underline">Xem tất cả</span>
          </div>

          <div className="space-y-5">
            {recentOrders.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-4">Chưa có đơn hàng nào.</p>
            ) : (
              recentOrders.map((order, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="relative mt-1">
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs uppercase">
                      {(order.name_receiver || 'K').charAt(0)}
                    </div>
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-blue-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {order.name_receiver || order.user_id || 'Khách hàng'}
                      </p>
                      <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">
                        {order.created_at ? new Date(order.created_at).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'}) : ''}
                      </span>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-600">
                      <p className="mb-1"><span className="font-medium">Mã ĐH:</span> #{order.id}</p>
                      <p className="font-semibold text-brand-600">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total_price || 0)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #e5e7eb;
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
}
