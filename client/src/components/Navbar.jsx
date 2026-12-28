
import { Link } from "react-router-dom";

function Navbar() {

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/login";
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
            <div className="container-fluid">

                <Link className="navbar-brand" to="/dashboard">
                    Sweety
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">

                    <ul className="navbar-nav me-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/dashboard">
                                Dashboard
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/readings">
                                Readings
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/reports">
                                Reports
                            </Link>
                        </li>

                    </ul>

                    <span className="navbar-text me-3">
                        {user?.name}
                    </span>

                    <button
                        className="btn btn-outline-success"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
