import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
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

        if (formData.password.length < 6) {
            setMessage("Password must be at least 6 characters");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/signup",
                formData
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Signup failed"
            );
        }
    };

    return (
        <div className="container">
            <div className="row mt-3">

                <h2 className="col-6 offset-3">
                    SignUp on Sweety
                </h2>

                <div className="col-8 offset-2">

                    <form onSubmit={handleSubmit} className="needs-validation">

                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">
                                Name
                            </label>

                            <input
                                name="name"
                                placeholder="Enter your name"
                                type="text"
                                className="form-control"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <div className="valid-feedback">
                                Looks Good!
                            </div>
                        </div>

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
                                minLength="6"
                                required
                            />
                        </div>

                        {message && (
                            <p className="text-danger">{message}</p>
                        )}

                        <button className="btn btn-success" type="submit">
                            SignUp
                        </button>

                        <p className="mt-3">
                            Already have an account? <Link to="/login">Login</Link>
                        </p>

                    </form>

                </div>
            </div>
        </div>
    );
}
export default Signup;
