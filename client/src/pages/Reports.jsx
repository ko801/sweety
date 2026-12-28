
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
            <>
                <p>Total Readings: {report.total_readings}</p>
                <p>Highest: {report.highest ?? "No data"}</p>
                <p>Lowest: {report.lowest ?? "No data"}</p>
                <p>Average: {report.average ?? "No data"}</p>
            </>
        );
    };

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h2>My Reports</h2>

                <form onSubmit={getReports} className="mb-4">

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
                    <p className="text-danger">{message}</p>
                )}

                {daily && (
                    <>
                        <hr />

                        <h4>Daily Report</h4>

                        {showDetails(daily.report)}

                        <h5>Daily Readings</h5>

                        {daily.readings.length === 0 ? (
                            <p>No readings found for this date.</p>
                        ) : (
                            <table className="table table-bordered">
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
                        )}

                        <hr />

                        <h4>Month-to-Date Report</h4>
                        {showDetails(monthly)}

                        <hr />

                        <h4>Previous Month Report</h4>
                        <p>
                            {previous.start_date} to {previous.end_date}
                        </p>

                        {showDetails(previous.report)}
                    </>
                )}

            </div>
        </>
    );
}

export default Reports;
