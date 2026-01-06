import MissionControl from "./components/MissionControl";

const missionsData = [
  {
    id: 1,
    name: "Apollo 11",
    status: "Pending",
    crew: ["Neil Armstrong", "Buzz Aldrin", "Michael Collins"],
  },
  {
    id: 2,
    name: "Mars Pathfinder",
    status: "Launched",
    crew: ["Sojourner"],
  },
  {
    id: 3,
    name: "Voyager 1",
    status: "Completed",
    crew: ["Unmanned"],
  },
];

function App() {
  return (
    <div>
      <h1>🚀 Space Mission Control</h1>
      <MissionControl missions={missionsData} />
    </div>
  );
}

export default App;
