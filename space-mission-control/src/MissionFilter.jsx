function MissionFilter({ setFilter }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Planned")}>Planned</button>
      <button onClick={() => setFilter("Active")}>Active</button>
      <button onClick={() => setFilter("Completed")}>Completed</button>
    </div>
  );
}

export default MissionFilter;
