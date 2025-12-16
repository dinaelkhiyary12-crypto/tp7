import React, { useState } from "react";

function AddEvent({ onAdd }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("Atelier");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = {
      id: Date.now(),
      title,
      date,
      location,
      type,
      description,
      favoris: false
    };

    onAdd(newEvent);

    setTitle("");
    setDate("");
    setLocation("");
    setType("Atelier");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <input
        type="text"
        placeholder="Lieu"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Atelier</option>
        <option>Conférence</option>
        <option>Personnel</option>
      </select>
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Enregistrer</button>
    </form>
  );
}

export default AddEvent;
