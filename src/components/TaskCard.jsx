import { useNavigate } from 'react-router-dom';

function TaskCard({ task, onDelete, onApplyLeave, showApply }) {
  const navigate = useNavigate();

  return (
    <div style={card}>
      <div>
        <h4 style={title}>{task.title}</h4>
        <p style={meta}>
          <b>Created By:</b> {task.createdBy}
        </p>
      </div>

      <div style={actions}>
        {showApply && (
          <button
            style={applyBtn}
            onClick={() => onApplyLeave(task.id)}
          >
            Apply Leave
          </button>
        )}

        <button
          style={viewBtn}
          onClick={() => navigate(`/task/${task.id}`)}
        >
          View Details
        </button>

        <button
          style={deleteBtn}
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const card = {
  background: '#fff',
  borderRadius: 10,
  padding: 16,
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const title = { margin: 0 };
const meta = { margin: 0, fontSize: 13, color: '#555' };

const actions = {
  display: 'flex',
  gap: 10,
  alignItems: 'center'
};

const viewBtn = {
  background: '#fff',
  color: '#1a73e8',
  border: '1px solid #1a73e8',
  padding: '6px 12px',
  borderRadius: 6,
  cursor: 'pointer'
};

const applyBtn = {
  background: '#e8f0fe',
  color: '#1a73e8',
  border: '1px dashed #1a73e8',
  padding: '6px 12px',
  borderRadius: 6,
  cursor: 'pointer'
};

const deleteBtn = {
  background: '#d93025',
  color: '#fff',
  border: 'none',
  padding: '6px 12px',
  borderRadius: 6,
  cursor: 'pointer'
};

export default TaskCard;
