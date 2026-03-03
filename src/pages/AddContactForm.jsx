import React from "react";
import { useNavigate } from "react-router-dom";

const AddContactForm = () => {
  const navigate = useNavigate();
  const [newContact, setNewContact] = React.useState({
    name: "",
    address: "",
    phone: "",
    email: "",
  });

  const handleChange = (e) => {
    setNewContact({
      ...newContact,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(
      "https://playground.4geeks.com/contact/agendas/tester25/contacts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newContact),
      },
    );
    if (response.ok) {
      alert("Contact added successfully!");
      setNewContact({
        name: "",
        address: "",
        phone: "",
        email: "",
      });
      navigate("/");
    } else {
      alert("Failed to add contact.");
    }
  };

  return (
    <div>
      <h1 className="text-center mt-5">Add New Contact</h1>
      <form className="col-12 col-md-6 mx-auto mt-4" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter full name"
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="address" className="form-label">
            Address
          </label>
          <input
            type="text"
            className="form-control"
            id="address"
            placeholder="Enter address"
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            type="text"
            className="form-control"
            id="phone"
            placeholder="Enter phone number"
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter email"
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Contact
        </button>
      </form>
    </div>
  );
};

export default AddContactForm;
