import React from 'react';
import { useState } from 'react';
import './NewGoal.css';

const NewGoal = props => {
  const[enteredValue, setEnteredValue] = useState('');

  const addGoalHandler = event => {
    event.preventDefault();

    const newGoal = {
      id: Math.random().toString(),
      text: enteredValue
    };

    props.onAddGoal(newGoal);
  };

  return (
    <form className="new-goal" onSubmit={addGoalHandler}>
      <input type="text" 
      value={enteredValue} 
      onChange={event => setEnteredValue(event.target.value)} />
      <button type="submit">Add Goal</button>
    </form>
  );
};

export default NewGoal;
