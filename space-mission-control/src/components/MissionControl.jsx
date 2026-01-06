import { useState } from "react";
import MissionCard from "./MissionCard";
import MissionAction from "./MissionAction";
import MissionFilter from "./MissionFilter";

function MissionControl({ missions }) {
  const [missionList, setMissionList] = useState(missions);
  const [filter, setFilter] = useState("All");

  function updateMissionStatus(id, newStatus) {
    setMissionList(prev =>
      prev.map(mission =>
        mission.id === id
          ? { ...mission, status: newStatus }
          : mission
      )
    );
  }

  const filteredMissions =
    filter === "All"
      ? missionList
      : missionList.filter(mission => mission.status === filter);

  return (
    <div>
      <MissionFilter setFilter={setFilter} />

      {filteredMissions.map(mission => (
        <div key={mission.id} style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" }}>
          <MissionCard mission={mission} />
          <MissionAction
            mission={mission}
            onStatusChange={updateMissionStatus}
          />
        </div>
      ))}
    </div>
  );
}

export default MissionControl;
