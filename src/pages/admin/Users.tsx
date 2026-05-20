import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import Toast from '../../components/Toast';

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.user.getAll();
      if (res.success && res.data) {
        setUsers(res.data);
      } else {
        setToast({ message: 'Không thể tải danh sách người dùng', type: 'error' });
      }
    } catch (error) {
      setToast({ message: 'Lỗi kết nối khi tải người dùng', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) return;
    
    try {
      const res = await api.user.delete(id);
      if (res.success) {
        setToast({ message: 'Xóa người dùng thành công', type: 'success' });
        fetchUsers();
      } else {
        setToast({ message: res.error || 'Lỗi khi xóa người dùng', type: 'error' });
      }
    } catch (error) {
      setToast({ message: 'Lỗi kết nối', type: 'error' });
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Quản lý Người Dùng</h2>
      </div>

      <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden p-4">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-sm font-medium border-b border-gray-50">
                <th className="px-6 py-5">ID</th>
                <th className="px-6 py-5">Tên</th>
                <th className="px-6 py-5">Số điện thoại</th>
                <th className="px-6 py-5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                    Chưa có người dùng nào
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-5 text-gray-400">#{user.id}</td>
                    <td className="px-6 py-5 font-semibold text-gray-900">{user.name || 'Chưa cập nhật'}</td>
                    <td className="px-6 py-5 text-gray-500">{user.phone}</td>
                    <td className="px-6 py-5 text-right">
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                        title="Xóa người dùng"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
