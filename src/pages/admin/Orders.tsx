import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import Toast from '../../components/Toast';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await api.orders.getAll();
      if (res.success && res.data) {
        setOrders(res.data);
      } else {
        setToast({ message: 'Không thể tải danh sách đơn hàng', type: 'error' });
      }
    } catch (error) {
      setToast({ message: 'Lỗi kết nối khi tải đơn hàng', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Đã giao hàng':
        return 'bg-green-100 text-green-800';
      case 'Đang xử lý':
        return 'bg-blue-100 text-blue-800';
      case 'Đã hủy':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Quản lý Đơn Hàng</h2>
      </div>

      <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden p-4">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-sm font-medium border-b border-gray-50">
                <th className="px-6 py-5">Mã ĐH</th>
                <th className="px-6 py-5">Khách hàng</th>
                <th className="px-6 py-5">Tổng tiền</th>
                <th className="px-6 py-5">Trạng thái</th>
                <th className="px-6 py-5 text-right">Ngày đặt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                    Chưa có đơn hàng nào
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-5 font-semibold text-gray-900">#{order.id}</td>
                    <td className="px-6 py-5">
                      <div className="font-medium text-gray-800">{order.name_receiver || order.user_id}</div>
                      <div className="text-xs text-gray-400">{order.phone_receiver}</div>
                    </td>
                    <td className="px-6 py-5 font-bold text-gray-900">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total_price || 0)}
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status || 'Chờ xác nhận'}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right text-gray-500">
                      {order.created_at ? new Date(order.created_at).toLocaleDateString('vi-VN') : 'N/A'}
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
