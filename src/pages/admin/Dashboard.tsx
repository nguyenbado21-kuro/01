import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    orders: 0,
    products: 0,
  });
  const [loading, setLoading] = useState(true);
  const [adminName, setAdminName] = useState('Quản trị viên');

  useEffect(() => {
    // Get admin name
    const userDataStr = localStorage.getItem('userData');
    if (userDataStr) {
      try {
        const data = JSON.parse(userDataStr);
        if (data.name) setAdminName(data.name);
      } catch (e) {}
    }

    const fetchStats = async () => {
      try {
        const [usersRes, ordersRes, productsRes] = await Promise.all([
          api.user.getAll(),
          api.orders.getAll(),
          api.products.getAll()
        ]);

        setStats({
          users: usersRes.success && usersRes.data ? usersRes.data.length : 0,
          orders: ordersRes.success && ordersRes.data ? ordersRes.data.length : 0,
          products: productsRes.success && productsRes.data ? productsRes.data.length : 0,
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const today = new Date().toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header Area */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Xin chào, {adminName}</h2>
          <p className="text-gray-500">Theo dõi tiến độ cửa hàng tại đây. Chúc một ngày làm việc hiệu quả!</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100 text-sm font-medium text-gray-600">
          {today}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        </div>
      </div>
      
      {/* Stat Cards - Pill shape style */}
      <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 mb-10 flex flex-col md:flex-row gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-100">
        
        {/* User Stat */}
        <div className="flex-1 flex items-center justify-center gap-6 p-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800 mb-1">Người dùng</p>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-gray-900">{loading ? '-' : stats.users}</span>
            </div>
          </div>
        </div>

        {/* Orders Stat */}
        <div className="flex-1 flex items-center justify-center gap-6 p-4">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800 mb-1">Đơn hàng</p>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-gray-900">{loading ? '-' : stats.orders}</span>
            </div>
          </div>
        </div>

        {/* Products Stat */}
        <div className="flex-1 flex items-center justify-center gap-6 p-4">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800 mb-1">Sản phẩm</p>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-gray-900">{loading ? '-' : stats.products}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Graph Area Placeholder */}
      <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-8 mb-8 relative overflow-hidden">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold text-gray-900">Hiệu suất</h3>
          <div className="bg-gray-50 px-4 py-2 rounded-full text-sm font-medium text-gray-600 flex items-center gap-2 cursor-pointer">
            Tháng này
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
        </div>
        
        <div className="h-64 flex items-center justify-center text-gray-400">
          <svg width="200" height="100" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-20">
            <path d="M0 80 C 40 80, 40 20, 80 20 C 120 20, 120 60, 160 60 C 180 60, 190 40, 200 30" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M0 90 C 50 90, 50 50, 100 50 C 150 50, 150 70, 200 60" stroke="#f97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
