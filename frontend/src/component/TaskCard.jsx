import React from 'react';
import { useTheme } from '../context/ContextProvider';
import toast from 'react-hot-toast';

const TaskCard = ({ task, onDelete, onMove }) => {
    const { theme } = useTheme();

    const statusOptions = ['To Do', 'In Progress', 'Done'];
    const otherStatuses = statusOptions.filter(s => s !== task.status);

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
            toast.success('Task deleted');
        }
    };

    return (
        <div className={`p-4 rounded-lg shadow-md border ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'}`}>
            <div className="flex justify-between items-start mb-2">
                <h3 className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {task.title}
                </h3>
                <button
                    onClick={handleDelete}
                    className={`text-xs p-1 rounded hover:bg-red-500 hover:text-white transition ${theme === 'dark' ? 'text-red-400' : 'text-red-500'}`}
                    title="Delete task"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>

            <p className={`text-xs mb-3 line-clamp-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                {task.description}
            </p>

            {/* Status Badge */}
            <div className="mb-3">
                <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${task.status === 'To Do' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                        task.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                            'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                    {task.status}
                </span>
            </div>

            {/* Move To Buttons */}
            {otherStatuses.length > 0 && (
                <div className="space-y-1">
                    {otherStatuses.map(status => (
                        <button
                            key={status}
                            onClick={() => {
                                onMove(task.id, status);
                                toast.success(`Task moved to ${status}`);
                            }}
                            className={`w-full text-xs py-1 px-2 rounded transition ${theme === 'dark'
                                    ? 'bg-gray-600 hover:bg-gray-500 text-gray-100'
                                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                                }`}
                        >
                            Move to {status}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TaskCard;
