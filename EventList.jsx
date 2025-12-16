import React, { useState } from "react";
import EventItem from "./EventItem";
import AddEvent from "./AddEvent";
import Header from "./Header";
import SearchEvent from "./SearchEvent";

function EventList() {
  const [events, setEvents] = useState([
    { id: 1, title: 'Photography', date: '2025-12-19', description: '', location: 'Tanger', type: 'Atelier', favoris: false },
    { id: 2, title: 'Machine Learning', date: '2025-12-27', description: 'Learning machine', location: 'à distance', type: 'Conference', favoris: false },
  ]);
  const [favorites, setFavorites] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null); // Gère l'événement à éditer

  const handleFavorite = (id) => {
    const updatedFavorites = favorites.includes(id)
      ? favorites.filter(favId => favId !== id)
      : [...favorites, id];
    setFavorites(updatedFavorites);
    setEvents(events.map(event => 
      event.id === id ? { ...event, favoris: !event.favoris } : event
    ));
  };

  const handleDelete = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  const handleEdit = (event) => {
    setEditingEvent(event); // Définir l'événement à éditer
  };

  const handleSaveEdit = (event) => {
    setEvents(events.map(e => e.id === event.id ? event : e)); // Sauvegarder l'événement modifié
    setEditingEvent(null); // Réinitialiser l'état d'édition
  };

  const handleCancelEdit = () => {
    setEditingEvent(null); // Annuler l'édition
  };

  const addNewEvent = (event) => {
    setEvents((prevEvents) => {
      const updatedEvents = [...prevEvents, { ...event, id: prevEvents.length + 1 }];
      // Trier les événements par date croissante
      return updatedEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    });
  };

  return (
    <div>
      <AddEvent onAdd={addNewEvent} />
      <Header events={events} />
      <SearchEvent events={events} setEvents={setEvents} />
      
      {/* Si un événement est en cours d'édition, afficher un formulaire d'édition */}
      {editingEvent && (
        <div>
          <h2>Modifier l'événement</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSaveEdit(editingEvent);
            }}
          >
            <input
              type="text"
              value={editingEvent.title}
              onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
            />
            <input
              type="date"
              value={editingEvent.date}
              onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
            />
            <input
              type="text"
              value={editingEvent.location}
              onChange={(e) => setEditingEvent({ ...editingEvent, location: e.target.value })}
            />
            <textarea
              value={editingEvent.description}
              onChange={(e) => setEditingEvent({ ...editingEvent, description: e.target.value })}
            />
            <button type="submit">Sauvegarder</button>
            <button type="button" onClick={handleCancelEdit}>Annuler</button>
          </form>
        </div>
      )}

      {/* Affichage de la liste des événements */}
      {events.map(event => (
        <EventItem
          key={event.id}
          event={event}
          onFavoris={handleFavorite}
          onDelete={handleDelete}
          onEdit={handleEdit} // Passer la fonction handleEdit à chaque EventItem
        />
      ))}
    </div>
  );
}

export default EventList;
