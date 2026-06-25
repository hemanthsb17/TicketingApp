import React, { useState } from "react";
import axios from "axios";
// import './TicketForm.css';

function TicketForm() {

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    createdBy: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/ticket",
        form
      );

      alert("Ticket Created Successfully");

      setForm({
        title: "",
        description: "",
        priority: "",
        createdBy: ""
      });

      window.dispatchEvent(
        new Event("ticketCreated")
      );

    } catch (error) {

      alert("Error creating ticket");
      console.error(error);

    }
  };

  return (
    <div className="ticket-form">

      <h2>Ticket Tracker</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">

          <label htmlFor="title">Title:</label>

          <input
            type="text"
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">
            Description:
          </label>

          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <label htmlFor="priority">
            Priority:
          </label>

          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            required
          >
            <option value="">
              Select
            </option>

            <option value="Low">
              LOW
            </option>

            <option value="Medium">
              MEDIUM
            </option>

            <option value="High">
              HIGH
            </option>

          </select>

          <label htmlFor="createdBy">
            Your Name:
          </label>

          <input
            type="text"
            id="createdBy"
            name="createdBy"
            value={form.createdBy}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="submit-btn"
          >
            Create Ticket
          </button>

        </div>

      </form>

    </div>
  );
}

export default TicketForm;