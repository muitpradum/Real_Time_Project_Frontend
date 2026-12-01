
import TaskCard from "./TaskCard";

const statuses = ["TODO", "IN PROGRESS", "COMPLETED"];

const TaskBoard = ({
    tasks,
    onStatusChange,
    onDelete
}) => {
    return (
        <div className="kanban-board">
            {statuses.map(status => {
                const filteredTasks = tasks.filter(
                    task => task.status === status
                );

                return (
                    <div className="kanban-column" key={status}>
                        <div className="column-heading">
                            <h3>{status}</h3>
                            <span>{filteredTasks.length}</span>
                        </div>

                        <div className="task-list">
                            {filteredTasks.map(task => (
                                <TaskCard
                                    key={task._id}
                                    task={task}
                                    onStatusChange={onStatusChange}
                                    onDelete={onDelete}
                                />
                            ))}

                            {filteredTasks.length === 0 && (
                                <p className="empty-state">
                                    No tasks available
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default TaskBoard;