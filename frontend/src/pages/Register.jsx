import { useState } from 'react';
import axios from 'axios';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student', itNumber: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Log the form data to verify the payload
    console.log("Form Data:", formData);

    // Validate the form data before sending the request
    if (!formData.name || !formData.email || !formData.password || !formData.role || !formData.itNumber) {
      alert("All fields are required.");
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      alert(res.data.msg);

      // Automatically log in the user after registration
      try {
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
          email: formData.email,
          password: formData.password
        });
        console.log('Login after registration:', loginRes.data);
        if (!loginRes.data.itNumber) {
          alert('Login after registration failed: IT number missing.');
          return;
        }
        localStorage.setItem('userRole', loginRes.data.role);
        localStorage.setItem('userName', loginRes.data.name);
        localStorage.setItem('userEmail', loginRes.data.email);
        localStorage.setItem('userId', loginRes.data.userId);
        localStorage.setItem('itNumber', loginRes.data.itNumber);
        if (loginRes.data.role === 'admin') {
          window.location.href = '/admin-dashboard';
        } else {
          window.location.href = '/student-dashboard';
        }
      } catch (loginErr) {
        alert('Automatic login after registration failed. Please try logging in manually.');
      }
      return;
    } catch (err) {
      if (err.response && err.response.data.errors) {
        // Display validation errors from the backend
        alert(err.response.data.errors.map(error => error.msg).join("\n"));
      } else {
        alert("Error registering user");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="p-8 bg-white shadow-md rounded-lg flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Create Account</h2>
        <input
          type="text"
          placeholder="Name"
          className="border p-2"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        
        <select
          className="border p-2"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="text"
          placeholder="Student Registration Number (e.g., IT20230001)"
          className="border p-2"
          value={formData.itNumber || ''}
          onChange={(e) => setFormData({ ...formData, itNumber: e.target.value })}
          pattern="^[A-Z]{2}[0-9]{4}[0-9]{4}$"
          title="Format: DEPTYYYYXXXX (e.g., IT20230001)"
          required
        />

        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
}