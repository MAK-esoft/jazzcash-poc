import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import Landing from './routes/Landing';
import Dashboard from './routes/Dashboard';

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/dashboard', element: <Dashboard /> },
  { path: '*', element: <Navigate to="/" replace /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
