import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center px-4">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to Your To-Do List
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Organize your tasks, boost your productivity
        </p>
        <div className="flex justify-center space-x-4">
          <a
            href="/login"
            className="btn-primary text-lg px-8 py-3"
          >
            Login
          </a>
          <a
            href="/register"
            className="btn-secondary text-lg px-8 py-3"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;

