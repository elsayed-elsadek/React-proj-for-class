import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ContextProvider';
import { updateNote } from '../services/noteService';

const EditModal = ({ note, isOpen, onClose, onNoteUpdated }) => {
    const [editTitle, setEditTitle] = useState(note?.title || '');
    const [editDescription, setEditDescription] = useState(note?.description || '');
    const [isLoading, setIsLoading] = useState(false);
    const { theme } = useTheme();

    if (!isOpen) return null;

    const handleEdit = async () => {
        if (!editTitle.trim() || !editDescription.trim()) {
            toast.error('Title and description cannot be empty');
            return;
        }

        setIsLoading(true);

        try {
            const response = await updateNote(note._id, {
                title: editTitle,
                description: editDescription
            });

            if (response && response.success) {
                toast.success('Note updated successfully');
                onClose();
                if (onNoteUpdated) {
                    onNoteUpdated();
                }
            } else {
                toast.error('Failed to update note');
            }
        } catch (err) {
            console.error('Error updating note:', err);
            const errorMsg = err.message || 'Failed to update note';
            toast.error(errorMsg);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'} rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto`}>

                {/* Header */}
                <div className={`flex justify-between items-center p-6 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h2 className="text-xl font-bold ">Edit Note</h2>
                    <button
                        onClick={onClose}
                        className={`text-2xl font-bold transition ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                        ×
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">

                    {/* Title Input */}
                    <div>
                        <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            Title
                        </label>
                        <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : 'bg-white border-gray-300 text-black placeholder:text-gray-500'}`}
                            placeholder="Note Title"
                        />
                    </div>

                    {/* Description Input */}
                    <div>
                        <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            Description
                        </label>
                        <textarea
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : 'bg-white border-gray-300 text-black placeholder:text-gray-500'}`}
                            rows="6"
                            placeholder="Note Description"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className={`flex justify-end items-center space-x-3 p-6 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className={`px-4 py-2 rounded-lg font-medium transition ${theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-300 hover:bg-gray-400 text-gray-800'} disabled:opacity-50`}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleEdit}
                        disabled={isLoading}
                        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition disabled:opacity-50"
                    >
                        {isLoading ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditModal;
