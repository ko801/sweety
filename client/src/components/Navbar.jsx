
import { Link } from "react-router-dom";

function Navbar() {

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "/login";
    };

    return (
        <nav className="navbar bg-white border-bottom sticky-top">
            <div className="container-fluid">

                <Link className="navbar-brand" to="/dashboard">
                    Sweety
                </Link>

                <ul className="navbar-nav flex-row me-auto">

                    <li className="nav-item">
                        <Link className="nav-link px-2" to="/dashboard">
                            Dashboard
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link px-2" to="/readings">
                            Readings
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link px-2" to="/reports">
                            Reports
                        </Link>
                    </li>

                </ul>

                <span className="navbar-text me-2">
                    {user?.name}
                </span>

                <button
                    className="btn btn-outline-success btn-sm"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>
        </nav>
    );
}

export default Navbar;
