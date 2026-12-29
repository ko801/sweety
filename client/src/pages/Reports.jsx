
import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Reports() {

    const [date, setDate] = useState("");
    const [daily, setDaily] = useState(null);
    const [monthly, setMonthly] = useState(null);
    const [previous, setPrevious] = useState(null);
    const [message, setMessage] = useState("");

    // Get Reports
    const getReports = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const token = localStorage.getItem("token");

            const headers = {
                Authorization: `Bearer ${token}`
            };

            const dailyResponse = await axios.get(
                `http://localhost:5000/api/reports/daily?date=${date}`,
                { headers }
            );

            const monthResponse = await axios.get(
                `http://localhost:5000/api/reports/month?date=${date}`,
                { headers }
            );

            const previousResponse = await axios.get(
                `http://localhost:5000/api/reports/previous-month?date=${date}`,
                { headers }
            );

            setDaily(dailyResponse.data);
            setMonthly(monthResponse.data);
            setPrevious(previousResponse.data);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to get reports"
            );
        }
    };

    // Show Report Details
    const showDetails = (report) => {
        return (
            <div className="row mt-3">

                <div className="col-md-3 col-6 mb-3">
                    <div className="report-card">
                        <p>Total Readings</p>
                        <h3>{report.total_readings}</h3>
                    </div>
                </div>

                <div className="col-md-3 col-6 mb-3">
                    <div className="report-card">
                        <p>Highest</p>
                        <h3>{report.highest ?? "No data"}</h3>
                    </div>
                </div>

                <div className="col-md-3 col-6 mb-3">
                    <div className="report-card">
                        <p>Lowest</p>
                        <h3>{report.lowest ?? "No data"}</h3>
                    </div>
                </div>

                <div className="col-md-3 col-6 mb-3">
                    <div className="report-card">
                        <p>Average</p>
                        <h3>{report.average ?? "No data"}</h3>
                    </div>
                </div>

            </div>
        );
    };

    return (
        <>
            <Navbar />

            <div className="container mt-4 report-page">

                <h2>My Reports</h2>
                <p>Check your daily and monthly glucose reports.</p>

                <form onSubmit={getReports} className="report-form">

                    <div className="mb-3">
                        <label className="form-label">
                            Select Date
                        </label>

                        <input
                            type="date"
                            className="form-control"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <button className="btn btn-success" type="submit">
                        Get Reports
                    </button>

                </form>

                {message && (
                    <p className="text-danger mt-3">{message}</p>
                )}

                {daily && (
                    <div className="mt-4">

                        <div className="report-section">
                            <h4>Daily Report</h4>

                            {showDetails(daily.report)}

                            <h5 className="mt-3">Daily Readings</h5>

                            {daily.readings.length === 0 ? (
                                <p className="text-muted">
                                    No readings found for this date.
                                </p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-bordered table-hover">
                                        <thead>
                                            <tr>
                                                <th>Slot</th>
                                                <th>Glucose Level</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {daily.readings.map((reading) => (
                                                <tr key={reading.id}>
                                                    <td>{reading.slot}</td>
                                                    <td>{reading.glucose_level} mg/dl</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>

                        <div className="report-section">
                            <h4>Month-to-Date Report</h4>
                            <p className="text-muted">
                                From the first day of the selected month to {date}
                            </p>

                            {showDetails(monthly)}
                        </div>

                        <div className="report-section">
                            <h4>Previous Month Report</h4>

                            <p className="text-muted">
                                {previous.start_date} to {previous.end_date}
                            </p>

                            {showDetails(previous.report)}
                        </div>

                    </div>
                )}

            </div>
        </>
    );
}

export default Reports;
