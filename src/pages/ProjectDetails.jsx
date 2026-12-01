
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";

import api from "../services/api";
import Navbar from "../components/Navbar";
import TaskBoard from "../components/TaskBoard";
import ActivityFeed from "../components/ActivityFeed";
import OnlineUsers from "../components/OnlineUsers";

const SOCKET_URL =
    import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

const ProjectDetails = () => {
    const { id } = useParams();

    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [activities, setActivities] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("MEDIUM");
    const [assignedTo, setAssignedTo] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    // LOAD INITIAL DATA
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [projectRes, taskRes, activityRes] =
                    await Promise.all([
                        api.get(`/projects/${id}`),
                        api.get(`/projects/${id}/tasks`),
                        api.get(`/activities/${id}`)
                    ]);

                setProject(projectRes.data);
                setTasks(taskRes.data);
                setActivities(activityRes.data);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load project"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    // SOCKET CONNECTION
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) return;

        const socket = io(SOCKET_URL, {
            auth: { token }
        });

        socket.on("connect", () => {
            socket.emit("joinProject", id, (result) => {
                if (result?.error) {
                    setError(result.error);
                }
            });
        });

        socket.on("connect_error", () => {
            setNotice("Real-time connection unavailable");
        });

        socket.on("taskCreated", (task) => {
            setTasks(prev => {
                if (prev.some(t => t._id === task._id)) return prev;
                return [task, ...prev];
            });

            setNotice("New task created");
        });

        socket.on("taskUpdated", (updatedTask) => {
            setTasks(prev =>
                prev.map(task =>
                    task._id === updatedTask._id
                        ? updatedTask
                        : task
                )
            );

            setNotice("Task updated in real time");
        });

        socket.on("taskDeleted", ({ taskId }) => {
            setTasks(prev =>
                prev.filter(task => task._id !== taskId)
            );
        });

        socket.on("newActivity", (activity) => {
            setActivities(prev => {
                if (prev.some(a => a._id === activity._id)) {
                    return prev;
                }

                return [activity, ...prev].slice(0, 50);
            });
        });

        socket.on("onlineUsers", (users) => {
            setOnlineUsers(users);
        });

        socket.on("projectUpdated", (updatedProject) => {
            setProject(updatedProject);
        });

        socket.on("projectDeleted", ({ projectId }) => {
            if (projectId === id) {
                window.location.href = "/dashboard";
            }
        });

        return () => {
            socket.emit("leaveProject", id);
            socket.disconnect();
        };
    }, [id]);

    // CREATE TASK
    const createTask = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post(
                `/projects/${id}/tasks`,
                {
                    title,
                    description,
                    priority,
                    assignedTo: assignedTo || null,
                    dueDate: dueDate || null
                }
            );

            setTasks(prev => {
                if (prev.some(t => t._id === res.data.task._id)) {
                    return prev;
                }

                return [res.data.task, ...prev];
            });

            setTitle("");
            setDescription("");
            setPriority("MEDIUM");
            setAssignedTo("");
            setDueDate("");

            setNotice("Task created successfully");

        } catch (err) {
            alert(err.response?.data?.message || "Task creation failed");
        }
    };

    // UPDATE TASK STATUS
    const updateTaskStatus = async (taskId, status) => {
        try {
            const res = await api.put(`/tasks/${taskId}`, {
                status
            });

            setTasks(prev =>
                prev.map(task =>
                    task._id === taskId ? res.data.task : task
                )
            );

        } catch (err) {
            alert(err.response?.data?.message || "Status update failed");
        }
    };

    // DELETE TASK
    const deleteTask = async (taskId) => {
        if (!window.confirm("Delete this task?")) return;

        try {
            await api.delete(`/tasks/${taskId}`);

            setTasks(prev =>
                prev.filter(task => task._id !== taskId)
            );

        } catch (err) {
            alert(err.response?.data?.message || "Delete failed");
        }
    };

    if (loading) {
        return <p className="loading">Loading project...</p>;
    }

    if (error && !project) {
        return <p className="error">{error}</p>;
    }

    if (!project) return null;

    return (
        <>
            <Navbar />

            <main className="project-details">

                <div className="project-header">
                    <div>
                        <h1>{project.name}</h1>
                        <p>{project.description}</p>
                    </div>

                    <span className="status">
                        {project.status}
                    </span>
                </div>

                {notice && (
                    <p className="success-message">
                        {notice}
                    </p>
                )}

                <div className="project-layout">

                    <section className="main-content">

                        <form
                            className="task-form"
                            onSubmit={createTask}
                        >
                            <h2>Create New Task</h2>

                            <input
                                placeholder="Task title"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                required
                            />

                            <textarea
                                placeholder="Task description"
                                value={description}
                                onChange={e =>
                                    setDescription(e.target.value)
                                }
                            />

                            <label>Priority</label>

                            <select
                                value={priority}
                                onChange={e =>
                                    setPriority(e.target.value)
                                }
                            >
                                <option value="LOW">Low</option>
                                <option value="MEDIUM">Medium</option>
                                <option value="HIGH">High</option>
                            </select>

                            <label>Assign Member</label>

                            <select
                                value={assignedTo}
                                onChange={e =>
                                    setAssignedTo(e.target.value)
                                }
                            >
                                <option value="">Unassigned</option>

                                {project.members.map(member => (
                                    <option
                                        key={member._id}
                                        value={member._id}
                                    >
                                        {member.name}
                                    </option>
                                ))}
                            </select>

                            <label>Due Date</label>

                            <input
                                type="date"
                                value={dueDate}
                                onChange={e =>
                                    setDueDate(e.target.value)
                                }
                            />

                            <button type="submit">
                                Create Task
                            </button>
                        </form>

                        <div className="board-heading">
                            <h2>Task Board</h2>
                            <span>{tasks.length} Tasks</span>
                        </div>

                        <TaskBoard
                            tasks={tasks}
                            onStatusChange={updateTaskStatus}
                            onDelete={deleteTask}
                        />

                    </section>

                    <aside className="sidebar">
                        <OnlineUsers users={onlineUsers} />

                        <ActivityFeed activities={activities} />
                    </aside>

                </div>
            </main>
        </>
    );
};

export default ProjectDetails;