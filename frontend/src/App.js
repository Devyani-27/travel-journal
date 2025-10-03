import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import TripList from "./components/TripList";
import TripForm from "./components/TripForm";
import Navbar from "./components/Navbar";
import TripDetails from "./components/TripDetails";

// Minimal ProtectedLayout component
const ProtectedLayout = ({ children }) => {
  const token = localStorage.getItem("token"); // check if user is logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return (
    <>
      <Navbar />
      <div className="container">{children}</div>
    </>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/trips"
          element={
            <ProtectedLayout>
              <TripList />
            </ProtectedLayout>
          }
        />
        <Route
          path="/add"
          element={
            <ProtectedLayout>
              <TripForm />
            </ProtectedLayout>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <ProtectedLayout>
              <TripForm />
            </ProtectedLayout>
          }
        />
        <Route
          path="/trips/:id"
          element={
            <ProtectedLayout>
              <TripDetails />
            </ProtectedLayout>
          }
        />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
