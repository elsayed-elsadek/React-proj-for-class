import api from './api';

// Get all notes
export const getAllNotes = async () => {
  try {
    const response = await api.get('/note');
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Create a new note
export const createNote = async (noteData) => {
  try {
    const response = await api.post('/note/add', noteData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Update a note
export const updateNote = async (noteId, noteData) => {
  try {
    const response = await api.put(`/note/${noteId}`, noteData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Delete a note
export const deleteNote = async (noteId) => {
  try {
    const response = await api.delete(`/note/${noteId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
