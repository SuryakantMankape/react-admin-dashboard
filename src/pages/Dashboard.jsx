import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';

function Dashboard() {
  const navigate = useNavigate();

  const { setTasks, setIsAuthenticated } = useContext(TaskContext);
  const { tasks, loading, error } = useTasks();

  const user = JSON.parse(localStorage.getItem('user'));

  /* ---------- LOCAL UI STATE ---------- */

  const [newTask, setNewTask] = useState('');
  const [leaves, setLeaves] = useState(
    JSON.parse(localStorage.getItem('leaves')) || []
  );
  const [leaveTaskId, setLeaveTaskId] = useState(null);
  const [leaveReason, setLeaveReason] = useState('');

  /* ---------- LOGOUT ---------- */

 const handleLogout = () => {
  setIsAuthenticated(false);
  navigate('/');
};


  /* ---------- LOADING / ERROR ---------- */

  if (loading) {
    return <div style={{ padding: 20 }}>Loading tasks...</div>;
  }

  if (error) {
    return <div style={{ padding: 20, color: 'red' }}>{error}</div>;
  }

  /* ---------- TASK LOGIC ---------- */

  const addTask = () => {
    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask,
      completed: false,
      createdBy: user.username
    };

    setTasks([...tasks, task]);
    setNewTask('');
  };

  const deleteTask = id => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const visibleTasks =
    user.role === 'ADMIN'
      ? tasks
      : tasks.filter(t => t.createdBy === user.username);

  /* ---------- LEAVE LOGIC ---------- */

  const submitLeave = task => {
    if (!leaveReason.trim()) return;

    const leave = {
      id: Date.now(),
      taskId: task.id,
      taskTitle: task.title,
      username: user.username,
      reason: leaveReason,
      status: 'PENDING'
    };

    const updated = [...leaves, leave];
    setLeaves(updated);
    localStorage.setItem('leaves', JSON.stringify(updated));

    setLeaveTaskId(null);
    setLeaveReason('');
  };

  const updateLeaveStatus = (id, status) => {
    const updated = leaves.map(l =>
      l.id === id ? { ...l, status } : l
    );
    setLeaves(updated);
    localStorage.setItem('leaves', JSON.stringify(updated));
  };

  const cancelLeave = id => {
    const updated = leaves.filter(l => l.id !== id);
    setLeaves(updated);
    localStorage.setItem('leaves', JSON.stringify(updated));
  };

  const visibleLeaves =
    user.role === 'ADMIN'
      ? leaves
      : leaves.filter(l => l.username === user.username);

  /* ---------- UI ---------- */

  return (
    <div style={page}>
      {/* ===== HEADER ===== */}
      <div style={header}>
        <h2>Dashboard ({user.role})</h2>

        <button style={logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* ===== TASKS ===== */}
      <div style={section}>
        <h3>Tasks</h3>

        {user.role === 'USER' && (
          <div style={taskInput}>
            <input
              placeholder="Enter task"
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
            />
            <button style={primaryBtn} onClick={addTask}>
              Add Task
            </button>
          </div>
        )}

        {visibleTasks.map(task => (
          <div key={task.id} style={{ marginBottom: 18 }}>
            <TaskCard
              task={task}
              onDelete={deleteTask}
              showApply={user.role === 'USER'}
              onApplyLeave={setLeaveTaskId}
            />

            {leaveTaskId === task.id && (
              <div style={leaveBox}>
                <textarea
                  placeholder="Reason for leave"
                  value={leaveReason}
                  onChange={e => setLeaveReason(e.target.value)}
                />
                <button
                  style={primaryBtn}
                  onClick={() => submitLeave(task)}
                >
                  Submit Leave
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ===== LEAVES ===== */}
      <div style={section}>
        <h3>Leave Requests</h3>

        {visibleLeaves.map(l => (
          <div key={l.id} style={leaveCard}>
            <div>
              <div><b>Task:</b> {l.taskTitle}</div>
              <div><b>Reason:</b> {l.reason}</div>
              <span style={{ ...statusBadge, ...statusColors[l.status] }}>
                {l.status}
              </span>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {user.role === 'ADMIN' && l.status === 'PENDING' && (
                <>
                  <button
                    style={approveBtn}
                    onClick={() => updateLeaveStatus(l.id, 'APPROVED')}
                  >
                    Approve
                  </button>
                  <button
                    style={rejectBtn}
                    onClick={() => updateLeaveStatus(l.id, 'REJECTED')}
                  >
                    Reject
                  </button>
                </>
              )}

              {user.role === 'USER' && l.status === 'PENDING' && (
                <button
                  style={rejectBtn}
                  onClick={() => cancelLeave(l.id)}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  padding: 20,
  maxWidth: 850,
  margin: 'auto',
  background: '#f4f6f8',
  minHeight: '100vh'
};

const header = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 20
};

const logoutBtn = {
  background: '#d93025',
  color: '#fff',
  border: 'none',
  padding: '8px 14px',
  borderRadius: 6,
  cursor: 'pointer'
};

const section = {
  background: '#fff',
  borderRadius: 10,
  padding: 20,
  marginBottom: 30,
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
};

const taskInput = {
  display: 'flex',
  gap: 10,
  marginBottom: 20
};

const leaveBox = {
  marginTop: 10,
  display: 'flex',
  flexDirection: 'column',
  gap: 8
};

const leaveCard = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 15,
  borderRadius: 8,
  background: '#f9fafb',
  marginBottom: 12
};

const statusBadge = {
  display: 'inline-block',
  marginTop: 6,
  padding: '4px 10px',
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 600
};

const statusColors = {
  APPROVED: { background: '#e6f4ea', color: '#137333' },
  REJECTED: { background: '#fce8e6', color: '#c5221f' },
  PENDING: { background: '#fef7e0', color: '#a15c00' }
};

const primaryBtn = {
  background: '#1a73e8',
  color: '#fff',
  border: 'none',
  padding: '8px 14px',
  borderRadius: 6,
  cursor: 'pointer'
};

const approveBtn = {
  background: '#1e8e3e',
  color: '#fff',
  border: 'none',
  padding: '8px 14px',
  borderRadius: 6,
  cursor: 'pointer'
};

const rejectBtn = {
  background: '#d93025',
  color: '#fff',
  border: 'none',
  padding: '8px 14px',
  borderRadius: 6,
  cursor: 'pointer'
};

export default Dashboard;
