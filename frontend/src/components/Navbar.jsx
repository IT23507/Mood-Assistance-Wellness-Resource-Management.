import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName');

  const handleLogout = () => {
    localStorage.clear(); // This wipes the memory
    navigate('/login');    // Go back to login
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md">
      <h1 className="font-bold text-xl text-blue-600">MERN Project</h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-600 italic">Hello, {userName}</span>
        <button 
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}