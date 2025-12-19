import React, { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../component/Navbar';
import TaskCard from '../component/TaskCard';
import { useProject, useTheme, useAuth } from '../context/ContextProvider';

const ProjectTasks = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getProject, getProjectTasks, deleteTask, moveTask } = useProject();
    const { theme } = useTheme();
    const { user } = useAuth();

    const project = getProject(id);
    const allTasks = getProjectTasks(id);

    const tasksByStatus = useMemo(() => {
        return {
            'To Do': allTasks.filter(t => t.status === 'To Do'),
            'In Progress': allTasks.filter(t => t.status === 'In Progress'),
            'Done': allTasks.filter(t => t.status === 'Done')
        };
    }, [allTasks]);

    if (!user) {
        navigate('/login');
        return null;
    }

    if (!project) {
        return (
            <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
                <Navbar />
                <div className="flex flex-col items-center justify-center h-[60vh]">
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-16 w-16 mb-4 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                        Project Not Found
                    </h2>
                    <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                        Back to Projects
                    </Link>
                </div>
            </div>
        );
    }

    const columns = ['To Do', 'In Progress', 'Done'];

    return (
        <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <Navbar />

            {/* Header */}
            <div className={`border-b ${theme === 'dark' ? 'border-gray-800 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <Link to="/" className={`text-indigo-600 hover:text-indigo-700 font-semibold text-sm mb-2 inline-block`}>
                                ← Back to Projects
                            </Link>
                            <h1 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                {project.title}
                            </h1>
                            <p className={`mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                                {project.description}
                            </p>
                        </div>
                        <Link
                            to="/add-task"
                            state={{ projectId: id }}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition"
                        >
                            + Add Task
                        </Link>
                    </div>
                </div>
            </div>

            {/* Tasks Board */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {columns.map(status => (
                        <div key={status} className={`rounded-lg p-4 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                                    {status}
                                </h2>
                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${theme === 'dark' ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-700'
                                    }`}>
                                    {tasksByStatus[status].length}
                                </span>
                            </div>

                            <div className="space-y-3 min-h-[400px]">
                                {tasksByStatus[status].length === 0 ? (
                                    <div className={`text-center py-12 rounded-lg border-2 border-dashed ${theme === 'dark' ? 'border-gray-700 text-gray-500' : 'border-gray-300 text-gray-400'}`}>
                                        <p className="text-sm">No tasks yet</p>
                                    </div>
                                ) : (
                                    tasksByStatus[status].map(task => (
                                        <TaskCard
                                            key={task.id}
                                            task={task}
                                            onDelete={deleteTask}
                                            onMove={moveTask}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectTasks;
