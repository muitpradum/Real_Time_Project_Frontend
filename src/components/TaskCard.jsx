
const TaskCard = ({ task, onStatusChange, onDelete }) => {
    return (
        <div className="task-card">
            <div className="task-card-top">
                <h4>{task.title}</h4>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(task._id)}
                >
                    ×
                </button>
            </div>

            <p>{task.description}</p>

            <span className={`priority ${task.priority?.toLowerCase()}`}>
                {task.priority}
            </span>

            <p>
                Assigned: {task.assignedTo?.name || "Unassigned"}
            </p>

            {task.dueDate && (
                <p>
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                </p>
            )}

            <select
                value={task.status}
                onChange={e =>
                    onStatusChange(task._id, e.target.value)
                }
            >
                <option value="TODO">TODO</option>
                <option value="IN PROGRESS">IN PROGRESS</option>
                <option value="COMPLETED">COMPLETED</option>
            </select>
        </div>
    );
};

export default TaskCard;