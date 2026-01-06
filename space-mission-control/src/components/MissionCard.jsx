function MissionCard({ mission }) {
  return (
    <div>
      <h2>{mission.name}</h2>
      <p><strong>Status:</strong> {mission.status}</p>
      <p><strong>Crew:</strong> {mission.crew.join(", ")}</p>
    </div>
  );
}

export default MissionCard;
