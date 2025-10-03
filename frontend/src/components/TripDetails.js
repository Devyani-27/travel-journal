import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";
import "../App.css";

const TripDetails = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [logs, setLogs] = useState([]);
  const [newLog, setNewLog] = useState({ title: "", content: "", date: "" });
  const [editingLogId, setEditingLogId] = useState(null);

  const fetchTrip = async () => {
    const res = await API.get(`/trips/${id}`);
    setTrip(res.data);
  };

  const fetchLogs = async () => {
    const res = await API.get(`/trips/${id}/logs`);
    setLogs(res.data);
  };

  useEffect(() => {
    fetchTrip();
    fetchLogs();
  }, [id]);

  const handleLogChange = (e) => {
    setNewLog({ ...newLog, [e.target.name]: e.target.value });
  };

  const addLog = async (e) => {
    e.preventDefault();
    await API.post(`/trips/${id}/logs`, newLog);
    setNewLog({ title: "", content: "", date: "" });
    fetchLogs();
  };

  const startEditLog = (log) => {
    setEditingLogId(log.id);
    setNewLog({ title: log.title, content: log.content, date: log.date });
  };

  const updateLog = async (e) => {
    e.preventDefault();
    await API.put(`/trips/${id}/logs/${editingLogId}`, newLog);
    setEditingLogId(null);
    setNewLog({ title: "", content: "", date: "" });
    fetchLogs();
  };

  const deleteLog = async (logId) => {
    await API.delete(`/trips/${id}/logs/${logId}`);
    fetchLogs();
  };

  if (!trip) return <p>Loading...</p>;

  return (
    <div className="trip-details-container">
      <h2>{trip.title}</h2>
      <p><strong>Destination:</strong> {trip.destination}</p>
      <p><strong>Dates:</strong> {trip.startDate} - {trip.endDate}</p>
      <p><strong>Budget:</strong> ${trip.budget}</p>
      <p><strong>Description:</strong> {trip.description}</p>
      <p><strong>Notes:</strong> {trip.notes}</p>

      <h3>Logs</h3>
      <ul className="log-list">
        {logs.map((log) => (
          <li key={log.id} className="log-item">
            <strong>{log.date} - {log.title}</strong>
            <p>{log.content}</p>
            <button onClick={() => startEditLog(log)} className="btn-link">Edit</button>
            <button onClick={() => deleteLog(log.id)} className="btn-danger">Delete</button>
          </li>
        ))}
      </ul>

      <h3>{editingLogId ? "Edit Log" : "Add Log"}</h3>
      <form onSubmit={editingLogId ? updateLog : addLog} className="trip-form">
        <input
          type="text"
          name="title"
          placeholder="Log Title"
          value={newLog.title}
          onChange={handleLogChange}
          required
        />
        <textarea
          name="content"
          placeholder="Log Content"
          value={newLog.content}
          onChange={handleLogChange}
          required
        />
        <input
          type="date"
          name="date"
          value={newLog.date}
          onChange={handleLogChange}
          required
        />
        <button type="submit" className="btn-primary">
          {editingLogId ? "Update Log" : "Add Log"}
        </button>
      </form>

      <Link to="/trips" className="back-link">Back to Trips</Link>
    </div>
  );
};

export default TripDetails;
