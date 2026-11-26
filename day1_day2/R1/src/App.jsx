import { useState } from 'react';
import GoalList from "./components/GoalList";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="Course-goals">
      <h2>Course Goals</h2>
      <GoalList />
    </div>
  );
}

export default App;