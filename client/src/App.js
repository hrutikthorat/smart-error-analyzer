import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [errors, setErrors] = useState([]);
  const [formData, setFormData] = useState({
    deviceName: "",
    errorType: "",
    layer: "",
    description: ""
  });

  const fetchErrors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/errors");
      setErrors(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchErrors();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/errors", formData);
      fetchErrors();

      setFormData({
        deviceName: "",
        errorType: "",
        layer: "",
        description: ""
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>Smart Network Error Analyzer</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="deviceName"
          placeholder="Device Name"
          value={formData.deviceName}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="errorType"
          placeholder="Error Type"
          value={formData.errorType}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="layer"
          placeholder="Layer"
          value={formData.layer}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <hr />

      <h3>Logged Errors</h3>

      {errors.map((err) => (
        <div key={err._id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <p><strong>Device:</strong> {err.deviceName}</p>
          <p><strong>Error:</strong> {err.errorType}</p>
          <p><strong>Layer:</strong> {err.layer}</p>
          <p><strong>Severity:</strong> {err.severity}</p>
          <p><strong>Risk Score:</strong> {err.riskScore}</p>
        </div>
      ))}
    </div>
  );
}

export default App;