import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { tasksAPI } from '../api/tasks.api.js';
import useTasks from '../hooks/useTasks.js';
import TaskForm from '../components/forms/TaskForm.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';

const EditTaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateTask } = useTasks();
  const [task, setTask] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await tasksAPI.getById(id);
        setTask(res.data.data.task);
      } catch (err) {
        toast.error('Task not found');
        navigate('/tasks');
      } finally {
        setIsFetching(false);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (data) => {
    setIsSaving(true);
    try {
      await updateTask(id, data);
      navigate('/tasks');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setIsSaving(false);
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
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Task</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Update the task details below.</p>
      </div>

      <div className="card p-6">
        {isFetching ? (
          <div className="flex justify-center py-10">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <TaskForm
            defaultValues={{
              title: task.title,
              description: task.description || '',
              status: task.status,
              priority: task.priority,
              dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 16) : '',
              tags: task.tags?.join(', ') || '',
            }}
            onSubmit={handleSubmit}
            isLoading={isSaving}
            submitLabel="Update Task"
          />
        )}
      </div>
    </div>
  );
};

export default EditTaskPage;
