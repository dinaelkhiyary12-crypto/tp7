import React from "react";

function EventItem({ event, onFavoris, onDelete, onEdit }) {
  const isPast = new Date(event.date) < new Date();

  return (
    <div style={isPast ? { background: "#111", color: "#fff" } : {}}>
      <h3>{event.title}</h3>
      <p>{event.date}</p>
      <p>{event.description}</p>
      <p>{event.location} - {event.type}</p>

      <button onClick={() => onFavoris(event.id)}>
        {event.favoris ? "💔 Retirer favoris" : "❤️ Ajouter aux favoris"}
      </button>

      <button onClick={() => onEdit(event)}>
        ✏️ Modifier
      </button>

      <button onClick={() => onDelete(event.id)}>
        ❌ Supprimer
      </button>
    </div>
  );
}

export default EventItem;
