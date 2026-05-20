import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import Toast from '../../components/Toast';

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.products.getAll();
      if (res.success && res.data) {
        setProducts(res.data);
      } else {
        setToast({ message: 'Không thể tải danh sách sản phẩm', type: 'error' });
      }
    } catch (error) {
      setToast({ message: 'Lỗi kết nối khi tải sản phẩm', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleToggleVisibility = async (product: any) => {
    try {
      // Check for multiple possible status fields from the API
      const isCurrentlyHidden = 
        product.status === 'hidden' || 
        product.status === '0' || 
        product.status === 0 || 
        product.is_hidden === true;
        
      // Use '1' for active/visible, '0' for hidden/inactive (common in PHP backends)
      const newStatus = isCurrentlyHidden ? '1' : '0';
      
      const res = await api.products.update(product.id, { status: newStatus } as any);
      
      if (res.success) {
        setToast({ message: 'Cập nhật trạng thái hiển thị thành công', type: 'success' });
        // Update local state
        setProducts(products.map(p => 
          p.id === product.id ? { ...p, status: newStatus } : p
        ));
      } else {
        setToast({ message: res.error || 'Lỗi khi cập nhật trạng thái', type: 'error' });
      }
    } catch (error) {
      setToast({ message: 'Lỗi kết nối', type: 'error' });
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Quản lý Sản Phẩm</h2>
      </div>

      <div className="bg-white rounded-[2rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden p-4">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-sm font-medium border-b border-gray-50">
                <th className="px-6 py-5">Hình ảnh</th>
                <th className="px-6 py-5">Tên sản phẩm</th>
                <th className="px-6 py-5">Giá</th>
                <th className="px-6 py-5 text-right">Hiển thị</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                    Chưa có sản phẩm nào
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const isHidden = 
                    product.status === 'hidden' || 
                    product.status === '0' || 
                    product.status === 0 || 
                    product.is_hidden === true;
                  return (
                    <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-5">
                        {product.product_images && product.product_images[0] ? (
                          <img 
                            src={product.product_images[0].link} 
                            alt={product.name} 
                            className="w-12 h-12 object-cover rounded-xl border border-gray-100 shadow-sm"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 text-xs font-medium">
                            No img
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-5 font-semibold text-gray-900 line-clamp-2 max-w-xs mt-3">
                        {product.name}
                      </td>
                      <td className="px-6 py-5 font-bold text-gray-900">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price || 0)}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="sr-only peer"
                            checked={!isHidden}
                            onChange={() => handleToggleVisibility(product)}
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 shadow-sm"></div>
                        </label>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
