import React, { useState } from "react";

function SearchEvent({ events, setEvents }){
  const [filterType, setFilterType] = useState('');

  const handleFilterChange = (e) => {
    const filter = e.target.value;
    setFilterType(filter);

    if (filter) {
      setEvents(events.filter(event => event.type === filter));
    } else {
      setEvents(events);
    }
  };

  return (
    <div>
      <label htmlFor="type">Filtrer par type:</label>
      <select id="type" value={filterType} onChange={handleFilterChange}>
        <option value="">Tous</option>
        <option value="Atelier">Atelier</option>
        <option value="Conference">Conférence</option>
        <option value="Personnel">Personnel</option>
      </select>
    </div>
  );
};

export default SearchEvent;
