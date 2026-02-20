import { useContext, useEffect, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import { fetchTasks } from '../services/api';

export function useTasks() {
  const { tasks, setTasks } = useContext(TaskContext);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (tasks.length > 0) return; // already have tasks

    async function loadTasks() {
      try {
        setLoading(true);
        const apiTasks = await fetchTasks();

        const normalized = apiTasks.map(t => ({
          id: t.id,
          title: t.title,
          completed: t.completed,
          createdBy: 'SYSTEM'
        }));

        setTasks(normalized);
      } catch (e) {
        setError('Failed to load tasks');
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  return { tasks, loading, error };
}
