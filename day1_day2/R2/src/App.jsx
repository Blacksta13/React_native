import { useState } from 'react';
import GoalList from "./components/GoalList/GoalList";
import NewGoal from "./components/NewGoal/NewGoal";

const App = () => {
  const [courseGoals, setCourseGoals] = useState([
    {id:'cg1',text:'Finish the Course'},
    {id:'cg2',text:'Learn all about the Course Main Topic'},
    {id:'cg3',text:'Help other students in the Course Q&A'}
  ]);
  const addGoalHandler = newGoal =>{
   setCourseGoals(prevGoals =>{
    return prevGoals.concat(newGoal);
   });
  }

  return (
    <div className="Course-goals">
      <h2>Course Goals</h2>
      <NewGoal onAddGoal = {addGoalHandler}/>
      <GoalList goals= {courseGoals}/>
    </div>
  );
}

export default App;