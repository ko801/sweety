
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Dashboard() {

    const [data, setData] = useState(null);
    const [message, setMessage] = useState("");

    const getDashboard = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5000/api/reports/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setData(response.data);

        } catch (error) {
            setMessage("Unable to load dashboard");
        }
    };

    useEffect(() => {
        getDashboard();
    }, []);

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h2>Welcome to Sweety!</h2>
                <p className="dashboard-text">Track your daily glucose readings.</p>

                {message && <p>{message}</p>}

                {data && (
                    <div className="row mt-4">

                        <div className="col-md-3 col-6 mb-3">
                            <div className="dashboard-card">
                                <h5>Total Readings</h5>
                                <h3>{data.total_readings}</h3>
                            </div>
                        </div>

                        <div className="col-md-3 col-6 mb-3">
                            <div className="dashboard-card">
                                <h5>Today's Readings</h5>
                                <h3>{data.today_readings}</h3>
                            </div>
                        </div>

                        <div className="col-md-3 col-6 mb-3">
                            <div className="dashboard-card">
                                <h5>Highest Glucose</h5>
                                <h3>{data.highest ?? "No data"}</h3>
                            </div>
                        </div>

                        <div className="col-md-3 col-6 mb-3">
                            <div className="dashboard-card">
                                <h5>Average Glucose</h5>
                                <h3>{data.average ?? "No data"}</h3>
                            </div>
                        </div>

                    </div>
                )}

            </div>
        </>
    );
}

export default Dashboard;
