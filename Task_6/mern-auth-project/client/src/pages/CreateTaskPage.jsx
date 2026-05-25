import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import useTasks from '../hooks/useTasks.js';
import TaskForm from '../components/forms/TaskForm.jsx';
import Button from '../components/ui/Button.jsx';

const CreateTaskPage = () => {
  const { createTask } = useTasks();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    try {
      await createTask(data);
      navigate('/tasks');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back
        </Button>
      </div>
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create New Task</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Fill in the details to create a new task.</p>
      </div>
      <div className="card p-6">
        <TaskForm onSubmit={handleSubmit} isLoading={isLoading} submitLabel="Create Task" />
      </div>
    </div>
  );
};

export default CreateTaskPage;
