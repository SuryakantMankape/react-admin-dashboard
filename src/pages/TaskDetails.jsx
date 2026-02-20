import { useParams } from 'react-router-dom';
import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

function TaskDetails() {
  const { id } = useParams();
  const { tasks } = useContext(TaskContext);

  const task = tasks.find(t => String(t.id) === id);

  if (!task) {
    return <div style={{ padding: 20 }}>Task not found</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Task Details</h2>

      <p><b>Title:</b> {task.title}</p>
      <p><b>Created By:</b> {task.createdBy}</p>
      <p><b>Status:</b> {task.completed ? 'Completed' : 'Pending'}</p>
    </div>
  );
}

export default TaskDetails;
