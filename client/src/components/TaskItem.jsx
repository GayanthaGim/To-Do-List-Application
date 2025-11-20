import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { formatDate, isOverdue } from '../utils/formatDate';
import { FiEdit2, FiTrash2, FiCheck } from 'react-icons/fi';
import TaskForm from './TaskForm';

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useTasks();
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const categoryColors = {
    Work: 'bg-blue-100 text-blue-800',
    Personal: 'bg-green-100 text-green-800',
    Shopping: 'bg-purple-100 text-purple-800',
    Health: 'bg-red-100 text-red-800',
    Other: 'bg-gray-100 text-gray-800',
  };

  const priorityColors = {
    High: 'bg-red-100 text-red-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    Low: 'bg-green-100 text-green-800',
  };

  const priorityDots = {
    High: 'bg-red-500',
    Medium: 'bg-yellow-500',
    Low: 'bg-green-500',
  };

  const overdue = isOverdue(task.dueDate, task.completed);

  const handleDelete = () => {
    deleteTask(task._id);
    setShowDeleteConfirm(false);
  };

  return (
    <>
      <div
        className={`card transition-all duration-200 hover:shadow-lg ${
          task.completed ? 'opacity-75' : ''
        }`}
      >
        <div className="flex items-start space-x-4">
          {/* Checkbox */}
          <button
            onClick={() => toggleTask(task._id)}
            className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              task.completed
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 hover:border-green-500'
            }`}
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed && <FiCheck className="text-white text-sm" />}
          </button>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3
                  className={`text-lg font-semibold mb-1 ${
                    task.completed
                      ? 'line-through text-gray-500'
                      : 'text-gray-900'
                  }`}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p
                    className={`text-sm mb-2 ${
                      task.completed ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    {task.description}
                  </p>
                )}
              </div>
            </div>

            {/* Tags and Date */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[task.category]}`}
              >
                {task.category}
              </span>
              <div className="flex items-center space-x-1">
                <span
                  className={`w-2 h-2 rounded-full ${priorityDots[task.priority]}`}
                ></span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}
                >
                  {task.priority}
                </span>
              </div>
              {task.dueDate && (
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    overdue
                      ? 'bg-red-100 text-red-800 font-semibold'
                      : task.completed
                      ? 'text-gray-500'
                      : 'text-gray-600 bg-gray-100'
                  }`}
                >
                  {overdue ? 'Overdue: ' : 'Due: '}
                  {formatDate(task.dueDate)}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            <button
              onClick={() => setShowEditForm(true)}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              aria-label="Edit task"
            >
              <FiEdit2 />
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              aria-label="Delete task"
            >
              <FiTrash2 />
            </button>
          </div>
        </div>
      </div>

      {/* Edit Form Modal */}
      {showEditForm && (
        <TaskForm task={task} onClose={() => setShowEditForm(false)} />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Delete Task?
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{task.title}"? This action cannot
              be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button onClick={handleDelete} className="btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskItem;

