import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../store/authContext';

export default function AdminRoute() {
  const { isLoggedIn } = useAuth();
  
  // Get user data from local storage
  const userDataStr = localStorage.getItem('userData');
  const userData = userDataStr ? JSON.parse(userDataStr) : null;

  // Check for admin role
  const isAdmin = isLoggedIn && (
    userData?.role === 'admin' || 
    userData?.isAdmin === true || 
    userData?.role_id === 1
  );

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold mb-4">403 Forbidden</h1>
        <p className="text-gray-600 mb-8">Bạn không có quyền truy cập trang này.</p>
        <a href="/" className="px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600">
          Về trang chủ
        </a>
      </div>
    );
  }

  return <Outlet />;
}
