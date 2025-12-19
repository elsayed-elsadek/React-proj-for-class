import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useTheme } from '../context/ContextProvider'
import EditModal from './EditModal'
import { deleteNote } from '../services/noteService'

const ProjectCard = ({ note, onNoteUpdated }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { theme } = useTheme();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        const response = await deleteNote(note._id);
        if (response && response.success) {
          toast.success('Note deleted successfully');
          if (onNoteUpdated) {
            onNoteUpdated();
          }
        } else {
          toast.error('Failed to delete note');
        }
      } catch (err) {
        console.error("Error deleting note:", err);
        const errorMsg = err.message || 'Failed to delete note';
        toast.error(errorMsg);
      }
    }
  };

  return (
    <>
      <div className={`p-3 sm:p-4 rounded-lg border transition duration-300 ease-in-out hover:shadow-xl ${theme === 'dark' ? 'bg-gray-800 border-gray-700 hover:bg-gray-750 shadow-gray-900' : 'bg-white border-gray-200 shadow-lg'}`}>

        {/* Note Content */}
        <div className="flex-grow">
          <h3 className={`text-base sm:text-lg md:text-xl font-semibold truncate mb-1 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`} title={note.title}>
            {note.title}
          </h3>
          <p className={`text-xs sm:text-sm overflow-hidden line-clamp-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {note.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className={`flex justify-end items-center space-x-2 mt-3 pt-3 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-100'}`}>

          {/* Edit Button */}
          <button
            className={`transition duration-150 ease-in-out p-0.5 sm:p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-opacity-50 ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300 hover:bg-blue-500 hover:bg-opacity-20 focus:ring-blue-400' : 'text-blue-500 hover:text-blue-700 hover:bg-blue-50 focus:ring-blue-500'}`}
            onClick={() => setIsModalOpen(true)}
            aria-label="Edit note"
            title="Edit"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-7-3l6-6m-6 6l-2 2m2-2l-2 2m2-2L14 7l4 4-6 6z" />
            </svg>
          </button>

          {/* Delete Button */}
          <button
            className={`transition duration-150 ease-in-out p-0.5 sm:p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-opacity-50 ${theme === 'dark' ? 'text-red-400 hover:text-red-300 hover:bg-red-500 hover:bg-opacity-20 focus:ring-red-400' : 'text-red-500 hover:text-red-700 hover:bg-red-50'}`}
            onClick={handleDelete}
            aria-label="Delete note"
            title="Delete"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      <EditModal
        note={note}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNoteUpdated={onNoteUpdated}
      />
    </>
  )
}

export default ProjectCard
