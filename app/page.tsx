"use client";

import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [formData, setFormData] = useState({
    projectName: "",
    controlRoomUrl: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/users", formData);
      console.log("Response:", response.data);

      alert("✅ Credential Saved Successfully!");

      setFormData({
        projectName: "",
        controlRoomUrl: "",
        username: "",
        password: "",
      });

    } catch (err) {
      console.log("Error:", err);
      alert("❌ Failed to Save Credential");
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        Control Room Credential Form
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <div>
          <label>Project Name</label>
          <input
            type="text"
            name="projectName"
            value={formData.projectName}
            onChange={handleChange}
            placeholder="Enter Project Name"
            required
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid gray",
              marginTop: "5px",
            }}
          />
        </div>

        <div>
          <label>Control Room URL</label>
          <input
            type="text"
            name="controlRoomUrl"
            value={formData.controlRoomUrl}
            onChange={handleChange}
            placeholder="https://controlroom.company.com"
            required
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid gray",
              marginTop: "5px",
            }}
          />
        </div>

        <div>
          <label>API Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter Username"
            required
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid gray",
              marginTop: "5px",
            }}
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter Password"
            required
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid gray",
              marginTop: "5px",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "black",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Save Credential
        </button>
      </form>
    </div>
  );
}
