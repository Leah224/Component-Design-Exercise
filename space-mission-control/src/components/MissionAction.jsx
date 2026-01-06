function MissionAction({ mission, onStatusChange }) {
  return (
    <div>
      {mission.status !== "Active" && (
        <button onClick={() => onStatusChange(mission.id, "Active")}>
          Launch Mission
        </button>
      )}

      {mission.status !== "Completed" && (
        <button onClick={() => onStatusChange(mission.id, "Completed")}>
          Complete Mission
        </button>
      )}

      {mission.status !== "Planned" && (
        <button onClick={() => onStatusChange(mission.id, "Planned")}>
          Reset to Planned
        </button>
      )}
    </div>
  );
}

export default MissionAction;
