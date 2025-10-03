import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../api";
import "..//App.css"; 

const TripForm = () => {
  const [trip, setTrip] = useState({ title:"", destination:"", startDate:"", endDate:"", budget:"", description:"", notes:"" });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if(id) API.get(`/trips/${id}`).then(res=>setTrip(res.data));
  }, [id]);

  const handleChange = e => setTrip({...trip, [e.target.name]: e.target.value});
  const handleSubmit = async e => {
    e.preventDefault();
    if(id) await API.put(`/trips/${id}`, trip);
    else await API.post("/trips", trip);
    navigate("/trips");
  };

  return (
    <div className="form-container">
      <h2>{id ? "Edit" : "Add"} Trip</h2>
      <form onSubmit={handleSubmit} className="trip-form">
        <input name="title" value={trip.title} placeholder="Title" onChange={handleChange} required />
        <input name="destination" value={trip.destination} placeholder="Destination" onChange={handleChange} required />
        <input type="date" name="startDate" value={trip.startDate} onChange={handleChange} required />
        <input type="date" name="endDate" value={trip.endDate} onChange={handleChange} required />
        <input type="number" name="budget" value={trip.budget} placeholder="Budget" onChange={handleChange} required />
        <textarea name="description" value={trip.description} placeholder="Description" onChange={handleChange}></textarea>
        <textarea name="notes" value={trip.notes} placeholder="Notes" onChange={handleChange}></textarea>
        <button type="submit" className="btn-primary">{id ? "Update" : "Add"} Trip</button>
      </form>
      <Link to="/trips" className="back-link">Back to List</Link>
    </div>
  );
};

export default TripForm;
