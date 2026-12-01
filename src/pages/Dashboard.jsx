
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

const Dashboard = () => {
    const [projects, setProjects] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProjects = async () => {
        try {
            const res = await api.get("/projects");
            setProjects(res.data);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load projects");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const createProject = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/projects", {
                name,
                description
            });

            setProjects(prev => [res.data.project, ...prev]);

            setName("");
            setDescription("");

        } catch (err) {
            alert(err.response?.data?.message || "Project creation failed");
        }
    };

    const deleteProject = async (id) => {
        if (!window.confirm("Delete this project?")) return;

        try {
            await api.delete(`/projects/${id}`);

            setProjects(prev =>
                prev.filter(project => project._id !== id)
            );
        } catch (err) {
            alert(err.response?.data?.message || "Delete failed");
        }
    };

    const filteredProjects = projects.filter(project =>
        project.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Navbar />

            <main className="dashboard">
                <div className="page-heading">
                    <div>
                        <h1>My Projects</h1>
                        <p>Manage all your team projects in one place.</p>
                    </div>
                    <span>{projects.length} Projects</span>
                </div>

                <form className="project-form" onSubmit={createProject}>
                    <h3>Create New Project</h3>

                    <input
                        placeholder="Project name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Project description"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                    />

                    <button>Create Project</button>
                </form>

                <input
                    className="search-input"
                    placeholder="Search projects..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                {loading && <p>Loading projects...</p>}
                {error && <p className="error">{error}</p>}

                {!loading && filteredProjects.length === 0 && (
                    <p>No projects found. Create your first project!</p>
                )}

                <div className="project-grid">
                    {filteredProjects.map(project => (
                        <div className="project-card" key={project._id}>
                            <h3>{project.name}</h3>

                            <p>{project.description}</p>

                            <span className="status">
                                {project.status}
                            </span>

                            <p>Priority: {project.priority}</p>

                            <p>
                                Members: {project.members?.length || 0}
                            </p>

                            <div className="card-actions">
                                <Link to={`/projects/${project._id}`}>
                                    View Details
                                </Link>

                                <button
                                    onClick={() => deleteProject(project._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </>
    );
};

export default Dashboard;