import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Navbar from '../component/Navbar';
import { useProject, useTheme, useAuth } from '../context/ContextProvider';
import toast from 'react-hot-toast';

const AddTask = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { projects, addTask } = useProject();
    const { theme } = useTheme();
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        projectId: location.state?.projectId || '',
        status: 'To Do'
    });

    const [isLoading, setIsLoading] = useState(false);

    if (!user) {
        navigate('/login');
        return null;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.title.trim() || !formData.description.trim() || !formData.projectId) {
            toast.error('Please fill in all fields');
            return;
        }

        setIsLoading(true);

        try {
            addTask({
                title: formData.title,
                description: formData.description,
                projectId: formData.projectId,
                status: formData.status
            });

            toast.success('Task created successfully!');
            navigate(`/project/${formData.projectId}`);
        } catch (err) {
            toast.error('Failed to create task');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <Navbar />

            <div className="max-w-2xl mx-auto px-4 py-8">
                <Link to="/" className={`text-indigo-600 hover:text-indigo-700 font-semibold text-sm mb-4 inline-block`}>
                    ← Back to Projects
                </Link>

                <div className={`rounded-lg shadow-lg p-8 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}>
                    <h1 className="text-3xl font-bold mb-6">Add New Task</h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Task Title */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                                Task Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                disabled={isLoading}
                                required
                                className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${theme === 'dark'
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400'
                                        : 'border-gray-300 text-gray-900 placeholder:text-gray-500'
                                    }`}
                                placeholder="Enter task title"
                            />
                        </div>

                        {/* Task Description */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                                Task Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                disabled={isLoading}
                                required
                                rows="4"
                                className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none transition ${theme === 'dark'
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400'
                                        : 'border-gray-300 text-gray-900 placeholder:text-gray-500'
                                    }`}
                                placeholder="Enter task description"
                            />
                        </div>

                        {/* Project Selection */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                                Select Project *
                            </label>
                            <select
                                name="projectId"
                                value={formData.projectId}
                                onChange={handleChange}
                                disabled={isLoading}
                                required
                                className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${theme === 'dark'
                                        ? 'bg-gray-700 border-gray-600 text-white'
                                        : 'border-gray-300 text-gray-900'
                                    }`}
                            >
                                <option value="">-- Select a Project --</option>
                                {projects.map(project => (
                                    <option key={project.id} value={project.id}>
                                        {project.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Status Selection */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                                Initial Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                disabled={isLoading}
                                className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${theme === 'dark'
                                        ? 'bg-gray-700 border-gray-600 text-white'
                                        : 'border-gray-300 text-gray-900'
                                    }`}
                            >
                                <option value="To Do">To Do</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Done">Done</option>
                            </select>
                        </div>

                        {/* Submit Button */}
                        <div className="flex gap-3 pt-4">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Creating Task...' : 'Create Task'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className={`flex-1 px-6 py-3 rounded-lg font-semibold transition ${theme === 'dark'
                                        ? 'bg-gray-700 hover:bg-gray-600 text-white'
                                        : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                                    }`}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddTask;
