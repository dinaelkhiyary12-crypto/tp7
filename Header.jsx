import React from "react";

function Header({ events }) {

  const favorisCount = events.filter(event => event.favoris).length;

  return (
    <div>
      <h1>Event Planner</h1>
      <p>{events.length} événements</p>
      <p>{favorisCount} favoris</p>
    </div>
  );
}

export default Header;
