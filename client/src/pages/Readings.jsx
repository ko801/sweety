
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Readings() {

    const [formData, setFormData] = useState({
        reading_date: "",
        slot: "",
        glucose_level: ""
    });

    const [readings, setReadings] = useState([]);
    const [message, setMessage] = useState("");
    const [editId, setEditId] = useState(null);

    // Get Readings
    const getReadings = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5000/api/readings",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReadings(response.data);

        } catch (error) {
            setMessage("Unable to get readings");
        }
    };

    useEffect(() => {
        getReadings();
    }, []);

    // Handle Input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Add or Update Reading
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const token = localStorage.getItem("token");

            let response;

            if (editId) {
                response = await axios.put(
                    `http://localhost:5000/api/readings/${editId}`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            } else {
                response = await axios.post(
                    "http://localhost:5000/api/readings",
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            }

            setMessage(response.data.message);

            setFormData({
                reading_date: "",
                slot: "",
                glucose_level: ""
            });

            setEditId(null);
            getReadings();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Something went wrong"
            );
        }
    };

    // Edit Reading
    const editReading = (reading) => {
        setFormData({
            reading_date: String(reading.reading_date).slice(0, 10),
            slot: reading.slot,
            glucose_level: reading.glucose_level
        });

        setEditId(reading.id);
        setMessage("");
    };

    // Delete Reading
    const deleteReading = async (id) => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.delete(
                `http://localhost:5000/api/readings/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);
            getReadings();

        } catch (error) {
            setMessage("Unable to delete reading");
        }
    };

    // Cancel Edit
    const cancelEdit = () => {
        setEditId(null);

        setFormData({
            reading_date: "",
            slot: "",
            glucose_level: ""
        });
    };

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h2>{editId ? "Edit Reading" : "Add Glucose Reading"}</h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Date</label>
                        <input
                            type="date"
                            name="reading_date"
                            className="form-control"
                            value={formData.reading_date}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Reading Slot</label>

                        <select
                            name="slot"
                            className="form-select"
                            value={formData.slot}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Slot</option>
                            <option value="Morning fasting">Morning fasting</option>
                            <option value="After breakfast">After breakfast</option>
                            <option value="After lunch">After lunch</option>
                            <option value="After dinner">After dinner</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Glucose Level (mg/dl)
                        </label>

                        <input
                            type="number"
                            name="glucose_level"
                            className="form-control"
                            placeholder="Enter glucose level"
                            value={formData.glucose_level}
                            onChange={handleChange}
                            min="40"
                            max="600"
                            step="1"
                            required
                        />
                    </div>

                    {message && <p>{message}</p>}

                    <button type="submit" className="btn btn-success">
                        {editId ? "Update Reading" : "Save Reading"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={cancelEdit}
                        >
                            Cancel
                        </button>
                    )}

                </form>

                <hr className="my-4" />

                <h2>My Readings</h2>

                {readings.length === 0 ? (
                    <p>No readings found.</p>
                ) : (
                    <table className="table table-bordered mt-3">

                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Slot</th>
                                <th>Glucose Level</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {readings.map((reading) => (
                                <tr key={reading.id}>
                                    <td>
                                        {String(reading.reading_date).slice(0, 10)}
                                    </td>

                                    <td>{reading.slot}</td>

                                    <td>{reading.glucose_level} mg/dl</td>

                                    <td>
                                        <button
                                            className="btn btn-primary btn-sm me-2"
                                            onClick={() => editReading(reading)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteReading(reading.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                )}

            </div>
        </>
    );
}

export default Readings;
