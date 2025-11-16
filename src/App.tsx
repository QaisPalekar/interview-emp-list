import "./App.css";
import { employees } from "./data";

function App() {
  return (
    <div className="employee-list">
      {employees.map((emp) => (
        <div key={emp.id}>
          <div>
            {emp.firstName} {emp.lastName}
          </div>
          <p>Position: {emp.position}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
