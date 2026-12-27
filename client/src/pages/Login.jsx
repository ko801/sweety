import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                formData
            );

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="container">
            <div className="row mt-3">
                <h2 className="col-6 offset-3">Login</h2>

                <div className="col-8 offset-2">
                    <form onSubmit={handleSubmit} className="needs-validation">
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">
                                Email
                            </label>

                            <input
                                name="email"
                                placeholder="Enter your email"
                                type="email"
                                className="form-control"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>

                            <input
                                name="password"
                                placeholder="Enter your password"
                                type="password"
                                className="form-control"
                                id="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {message && (
                            <p className="text-danger">{message}</p>
                        )}
                        <button className="btn btn-success" type="submit">
                            Login
                        </button>

                        <p className="mt-3">
                            Don't have an account? <Link to="/signup">Sign up</Link>
                        </p>

                    </form>

                </div>

            </div>
        </div>
    );
}
export default Login;
