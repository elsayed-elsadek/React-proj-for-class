import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ContextProvider';
import { registerUser } from '../services/authService';

const SignUp = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await registerUser(formData);
      console.log('Server Response:', response);
      toast.success(response.message || 'Registration Successful');
      navigate("/login");
    } catch (err) {
      toast.error(err.message || 'Registration Failed');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <div className={`w-full max-w-md p-8 space-y-6 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-xl shadow-lg`}>

        <h2 className="text-3xl font-bold text-center">
          Create Your Account
        </h2>

        <form className="space-y-6" onSubmit={handleSubmit}>

          <div>
            <label
              htmlFor="name"
              className={`text-sm font-medium block mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
            >
              Username
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : 'border-gray-300 text-black placeholder:text-gray-500'}`}
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className={`text-sm font-medium block mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : 'border-gray-300 text-black placeholder:text-gray-500'}`}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className={`text-sm font-medium block mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 border rounded-md focus:ring-indigo-500 focus:border-indigo-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : 'border-gray-300 text-black placeholder:text-gray-500'}`}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out disabled:opacity-50"
          >
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>

        <div className="text-center text-sm">
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
            Already have an account?
            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
              Log In
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default SignUp;