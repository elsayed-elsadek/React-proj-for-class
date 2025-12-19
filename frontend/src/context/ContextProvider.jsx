import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';

const authContext = createContext();
const themeContext = createContext();
const projectContext = createContext();

const ContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [isInitialized, setIsInitialized] = useState(true);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [projects, setProjects] = useState(() => {
    const stored = localStorage.getItem('projects');
    return stored ? JSON.parse(stored) : [];
  });
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  });

  // Save theme to localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Save projects to localStorage
  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Project management
  const addProject = (project) => {
    const newProject = { ...project, id: uuidv4() };
    setProjects([...projects, newProject]);
    return newProject;
  };

  const getProject = (id) => {
    return projects.find(p => p.id === id);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
    // حذف جميع المهام المرتبطة بهذا المشروع
    setTasks(tasks.filter(task => task.projectId !== id));
  };

  // Task management
  const addTask = (task) => {
    const newTask = { ...task, id: uuidv4(), createdAt: new Date().toISOString() };
    setTasks([...tasks, newTask]);
    return newTask;
  };

  const getProjectTasks = (projectId) => {
    return tasks.filter(task => task.projectId === projectId);
  };

  const updateTask = (taskId, updates) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, ...updates } : task));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const moveTask = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
  };

  return (
    <authContext.Provider value={{ user, login, logout, isInitialized }}>
      <themeContext.Provider value={{ theme, toggleTheme }}>
        <projectContext.Provider value={{
          projects,
          tasks,
          addProject,
          getProject,
          deleteProject,
          addTask,
          getProjectTasks,
          updateTask,
          deleteTask,
          moveTask
        }}>
          {children}
        </projectContext.Provider>
      </themeContext.Provider>
    </authContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(authContext);
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(themeContext);
// eslint-disable-next-line react-refresh/only-export-components
export const useProject = () => useContext(projectContext);
export default ContextProvider;
