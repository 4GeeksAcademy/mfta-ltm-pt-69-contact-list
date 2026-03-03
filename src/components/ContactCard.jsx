import React from "react";

const ContactCard = ({ contact }) => {
  return (
    <div className="d-flex shadow-sm rounded-3 border p-3 mb-3 gap-3 align-items-center">
      <div>
        <img
          src="https://i.pravatar.cc/120"
          alt={contact.name}
          className="rounded-circle object-cover"
        />
      </div>
      <div>
        <h2 className="text-lg font-semibold">{contact.name}</h2>
        <p>{contact.address}</p>
        <p>{contact.phone}</p>
        <p>{contact.email}</p>
      </div>
      <div>
        <button className="btn btn-primary px-4 py-2 rounded">Edit</button>
        <button className="btn btn-danger px-4 py-2 rounded ms-2">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
