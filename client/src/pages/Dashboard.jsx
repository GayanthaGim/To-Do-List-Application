import { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import Statistics from '../components/Statistics';
import FilterBar from '../components/FilterBar';
import SearchBar from '../components/SearchBar';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import { FiPlus } from 'react-icons/fi';

const Dashboard = () => {
  const { fetchTasks, fetchStats } = useTasks();
  const [showTaskForm, setShowTaskForm] = useState(false);

  useEffect(() => {
    fetchTasks();
    fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage your tasks efficiently</p>
          </div>
          <button
            onClick={() => setShowTaskForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <FiPlus className="text-lg" />
            <span>New Task</span>
          </button>
        </div>

        {/* Statistics */}
        <Statistics />

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar />
        </div>

        {/* Filters */}
        <FilterBar />

        {/* Task List */}
        <TaskList />

        {/* Task Form Modal */}
        {showTaskForm && (
          <TaskForm task={null} onClose={() => setShowTaskForm(false)} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;

