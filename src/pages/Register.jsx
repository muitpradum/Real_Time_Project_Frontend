
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(
                form.name,
                form.email,
                form.password
            );

            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message || "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Create Account</h1>
                <p>Start managing your projects today.</p>

                {error && <p className="error">{error}</p>}

                <input
                    placeholder="Full name"
                    required
                    value={form.name}
                    onChange={e => setForm({
                        ...form,
                        name: e.target.value
                    })}
                />

                <input
                    type="email"
                    placeholder="Email address"
                    required
                    value={form.email}
                    onChange={e => setForm({
                        ...form,
                        email: e.target.value
                    })}
                />

                <input
                    type="password"
                    placeholder="Password (minimum 8 characters)"
                    minLength={8}
                    required
                    value={form.password}
                    onChange={e => setForm({
                        ...form,
                        password: e.target.value
                    })}
                />

                <button disabled={loading}>
                    {loading ? "Creating account..." : "Register"}
                </button>

                <p>
                    Already registered?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;