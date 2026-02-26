import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// --- AUTH & CORE PAGES ---
import Register from './pages/Register';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';

// --- WELLNESS & GOAL MODULES ---
import WellnessCenter from './pages/WellnessCenter';
import GoalHistory from './pages/GoalHistory';

// --- RESOURCE LIBRARY MODULES ---
import ResourceLibrary from './pages/ResourceLibrary';       // Main student library
import SavedResources from './pages/SavedResources';         // Student's bookmarked items
import AdminResourceList from './pages/AdminResourceList';   // Admin management list
import AdminAddResource from './pages/AdminAddResource';     // Admin creation form
import AdminEditResource from './pages/AdminEditResource';   // Admin update form



function App() {
  return (
    <Router>
      <Routes>
        {/* --- AUTHENTICATION ROUTES --- */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        
        {/* --- DASHBOARD ROUTES --- */}
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        
        {/* --- WELLNESS & GOAL TRACKING --- */}
        <Route path="/wellness" element={<WellnessCenter />} />
        <Route path="/wellness/history" element={<GoalHistory />} />

        {/* --- STUDENT RESOURCE ROUTES --- */}
        <Route path="/resources" element={<ResourceLibrary />} />
        <Route path="/saved" element={<SavedResources />} />

        {/* --- ADMIN RESOURCE MANAGEMENT ROUTES --- */}
        <Route path="/admin/resources" element={<AdminResourceList />} />
        <Route path="/admin/resources/add" element={<AdminAddResource />} />
        <Route path="/admin/resources/edit/:id" element={<AdminEditResource />} />

        {/* --- NAVIGATION FALLBACKS --- */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;