import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme, useProject } from '../context/ContextProvider';
import Navbar from '../component/Navbar';
import { createNote } from '../services/noteService';

const AddProjectPage = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { addProject } = useProject();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      toast.error('Project title and description cannot be empty.');
      return;
    }

    addProjectHandler(title, description)
  };

  const addProjectHandler = async (projectTitle, projectDescription) => {
    setIsLoading(true);

    try {
      // Add to local state (localStorage)
      const newProject = addProject({
        title: projectTitle,
        description: projectDescription
      });

      // Also save to backend if token exists
      const token = localStorage.getItem('token');
      if (token) {
        try {
          await createNote({
            title: projectTitle,
            description: projectDescription
          });
        } catch (err) {
          console.error("Backend error (non-critical):", err);
          // Don't fail the whole operation if backend fails
        }
      }

      toast.success('Project created successfully!');
      navigate('/');

    } catch (err) {
      console.error("Error creating project:", err);
      toast.error('Failed to create project. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>

      <Navbar />
      <div className={`min-h-screen flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Link to="/" className={`text-indigo-600 hover:text-indigo-700 font-semibold text-xs sm:text-sm mb-4 inline-block fixed top-16 sm:top-20 left-4 sm:left-[10%]`}>
          ← Back to home
        </Link>
        <div className={`max-w-xl w-full space-y-6 sm:space-y-8 p-6 sm:p-10 rounded-xl shadow-2xl ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}>

          <div className="text-center">
            <h2 className={`mt-4 sm:mt-6 text-2xl sm:text-3xl font-extrabold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Add New Project
            </h2>
            <p className={`mt-2 text-xs sm:text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Fill in the details to start your project.
            </p>
          </div>

          <form className="mt-6 sm:mt-8 space-y-4 sm:space-y-6" onSubmit={handleSubmit}>

            <div>
              <label htmlFor="projectTitle" className={`block text-xs sm:text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Project Title
              </label>
              <input
                id="projectTitle"
                name="projectTitle"
                type="text"
                required
                className={`mt-1 appearance-none relative block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-xs sm:text-sm ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : 'border-gray-300 placeholder-gray-500 text-gray-900'}`}
                placeholder="Design the main dashboard UI"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="projectDescription" className={`block text-xs sm:text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Project Description
              </label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                rows="4"
                required
                className={`mt-1 appearance-none relative block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-xs sm:text-sm resize-none ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : 'border-gray-300 placeholder-gray-500 text-gray-900'}`}
                placeholder="Detailed description of project and main objectives..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className={`group relative w-full flex justify-center py-2 sm:py-3 px-4 border border-transparent text-xs sm:text-sm font-medium rounded-md text-white transition duration-150 ease-in-out 
                ${isLoading
                    ? theme === 'dark' ? 'bg-gray-600 cursor-not-allowed' : 'bg-gray-400 cursor-not-allowed'
                    : 'bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500'
                  }`
                }
              >
                {isLoading ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </form>
        </div>


      </div>
    </>

  );
};

export default AddProjectPage;