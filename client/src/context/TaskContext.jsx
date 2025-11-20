import { createContext, useState, useContext } from 'react';
import API from '../utils/api';
import { toast } from 'react-toastify';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    status: 'All',
    category: 'All',
    priority: 'All',
    search: '',
    sortBy: 'createdAt',
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (filters.status === 'Active') params.append('completed', 'false');
      else if (filters.status === 'Completed') params.append('completed', 'true');
      
      if (filters.category !== 'All') params.append('category', filters.category);
      if (filters.priority !== 'All') params.append('priority', filters.priority);
      if (filters.search) params.append('search', filters.search);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);

      const res = await API.get(`/tasks?${params.toString()}`);
      setTasks(res.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await API.get('/tasks/stats');
      setStats(res.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const createTask = async (taskData) => {
    try {
      const res = await API.post('/tasks', taskData);
      setTasks([res.data, ...tasks]);
      await fetchStats();
      toast.success('Task created successfully');
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
      throw error;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const res = await API.put(`/tasks/${id}`, taskData);
      setTasks(tasks.map((task) => (task._id === id ? res.data : task)));
      await fetchStats();
      toast.success('Task updated successfully');
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
      throw error;
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await API.patch(`/tasks/${id}/toggle`);
      setTasks(tasks.map((task) => (task._id === id ? res.data : task)));
      await fetchStats();
      const message = res.data.completed ? 'Task completed!' : 'Task marked as active';
      toast.success(message);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to toggle task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
      await fetchStats();
      toast.success('Task deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loading,
        filters,
        setFilters,
        fetchTasks,
        fetchStats,
        createTask,
        updateTask,
        toggleTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
};

