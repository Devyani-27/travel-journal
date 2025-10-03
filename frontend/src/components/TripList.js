import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import "..//App.css";

const TripList = () => {
  const [trips, setTrips] = useState([]);

  const fetchTrips = async () => {
    const res = await API.get("/trips");
    setTrips(res.data);
  };

  const deleteTrip = async (id) => {
    await API.delete(`/trips/${id}`);
    setTrips(trips.filter((t) => t.id !== id));
  };

  useEffect(() => { fetchTrips(); }, []);

  return (
    <div className="trip-list-container">
      <h2>My Trips</h2>
      <div className="list-header">
        <Link to="/add" className="btn-primary">Add Trip</Link>
      </div>
      <table className="trip-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Destination</th>
            <th>Start</th>
            <th>End</th>
            <th>Budget</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trips.map((trip) => (
            <tr key={trip.id}>
              <td>
  <Link to={`/trips/${trip.id}`} className="btn-link">
    {trip.title}
  </Link>
</td>
              <td>{trip.destination}</td>
              <td>{trip.startDate}</td>
              <td>{trip.endDate}</td>
              <td>{trip.budget}</td>
              <td>
                <Link to={`/edit/${trip.id}`} className="btn-link">Edit</Link>
                <button onClick={() => deleteTrip(trip.id)} className="btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TripList;
