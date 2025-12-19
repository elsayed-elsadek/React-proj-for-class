import React, { useEffect, useState } from 'react'
import Navbar from "../component/Navbar"
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import ProjectCard from '../component/ProjectCard'
import { useAuth, useTheme, useProject } from '../context/ContextProvider'
import { getAllNotes } from '../services/noteService'

const Home = () => {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const { user, isInitialized } = useAuth()
  const { theme } = useTheme()
  const { projects, deleteProject } = useProject()
  const navigate = useNavigate()

  const handleNoteUpdated = async () => {
    try {
      const data = await getAllNotes();
      setNotes(data.notes);
    } catch (err) {
      console.log(err);
      toast.error('Failed to fetch notes');
    }
  };

  useEffect(() => {
    if (!isInitialized) return; // انتظر حتى يتم التحقق من localStorage

    if (!user) {
      navigate('/login');
      return;
    }
    handleNoteUpdated();
    setLoading(false);
  }, [user, isInitialized, navigate])

  if (loading) {
    return (
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'}`}>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-purple-600 rounded-full animate-spin"></div>
            <div className={`text-lg font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              Loading your workspace...
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'}`}>
      <Navbar />

      {/* Combined Notes & Projects Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8 sm:mb-10">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r ${theme === 'dark' ? 'from-blue-400 to-purple-400' : 'from-blue-600 to-purple-600'} bg-clip-text text-transparent`}>
            My Items
          </h2>
          <p className={`text-xs sm:text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {notes.length + projects.length} {notes.length + projects.length === 1 ? 'item' : 'items'} total
          </p>
        </div>

        {notes.length === 0 && projects.length === 0 ? (
          <div className={`rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center ${theme === 'dark' ? 'border-gray-700 bg-gray-800 bg-opacity-50' : 'border-gray-300 bg-white bg-opacity-50'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-12 sm:h-20 w-12 sm:w-20 mx-auto mb-4 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4" />
            </svg>
            <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              No Items Yet
            </h3>
            <p className={`mb-4 sm:mb-6 text-sm sm:text-base ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Create your first note or project to get started!
            </p>
            <Link to="/add-project" className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition">
              Create Item
            </Link>
          </div>
        ) : (
          <div className='grid grid-cols-1 gap-3 sm:gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'>
            {/* Notes */}
            {notes.map((note) => (
              <ProjectCard key={note._id} note={note} onNoteUpdated={handleNoteUpdated} />
            ))}

            {/* Projects */}
            {projects.map((project) => (
              <div
                key={project.id}
                className={`group p-4 sm:p-6 rounded-xl border transition-all duration-300 ${theme === 'dark' ? 'bg-gradient-to-br from-gray-800 to-gray-700 border-gray-700 hover:border-cyan-500' : 'bg-gradient-to-br from-white to-gray-50 border-gray-200 hover:border-cyan-500'}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 sm:p-3 rounded-lg ${theme === 'dark' ? 'bg-cyan-500 bg-opacity-20' : 'bg-cyan-500 bg-opacity-10'}`}>
                    <svg className="w-5 sm:w-6 h-5 sm:h-6 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.confirm(`Delete "${project.title}"? All tasks will be removed.`)) {
                        deleteProject(project.id);
                        toast.success('Project deleted');
                      }
                    }}
                    className={`p-1.5 sm:p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100 ${theme === 'dark' ? 'hover:bg-red-500 hover:bg-opacity-20 text-red-400 hover:text-red-300' : 'hover:bg-red-500 hover:bg-opacity-10 text-red-500 hover:text-red-600'}`}
                    title="Delete project"
                  >
                    <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
                <Link
                  to={`/project/${project.id}`}
                  className="block group/link cursor-pointer"
                >
                  <h3 className={`text-base sm:text-lg font-bold mb-2 group-hover/link:text-cyan-500 transition ${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-xs sm:text-sm line-clamp-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {project.description}
                  </p>
                  <div className={`mt-3 sm:mt-4 pt-3 sm:pt-4 border-t ${theme === 'dark' ? 'border-gray-600' : 'border-gray-200'}`}>
                    <p className={`text-xs font-semibold ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
                      Click to open project →
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 flex flex-col gap-2 sm:gap-3 z-40">
        <Link
          to="/add-project"
          className='group relative w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full p-0 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-110 flex items-center justify-center'
          title="Add Note"
        >
          <span className="text-lg sm:text-xl">📝</span>
          <div className="absolute bottom-full right-0 mb-2 sm:mb-3 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition">
            New Note
          </div>
        </Link>
        <Link
          to="/add-task"
          className='group relative w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white rounded-full p-0 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-110 flex items-center justify-center'
          title="Add Task"
        >
          <span className="text-lg sm:text-xl">✓</span>
          <div className="absolute bottom-full right-0 mb-2 sm:mb-3 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition">
            New Task
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Home