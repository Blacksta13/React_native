import { createContext, useReducer } from 'react';
import { updateStudent } from '../util/http';

export const StudentContext = createContext({
  students: [],
  addStudent: ({ name, email, course, age }) => {},
  setStudents: (students) => {},
  updateStudent:(id,{ name, email, course, age})=>{}

});

function studentReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [action.payload, ...state];
    case 'SET':
      const inverted = action.payload.reverse();
      return inverted;
    case 'UPDATE':{
      const index = state.findIndex((student)=>student.id === action.payload.id);
      const updateStudents = [...state];
      updateStudents[index] ={
        ...state[index],
        ...action.payload.data,
      };
      return updateStudents;
    }
        
    default:
      return state;
  }
}

function StudentContextProvider({ children }) {
  const [studentsState, dispatch] = useReducer(studentReducer, []);

  function addStudent(studentData) {
    dispatch({ type: 'ADD', payload: studentData });
  }

  function setStudents(students) {
    dispatch({ type: 'SET', payload: students });
  }
  function updateStudent(id, studentData){
    dispatch({ type: 'UPDATE', payload: {id: id,data: studentData} });
  }



  const value = {
    students: studentsState,
    addStudent: addStudent,
    setStudents: setStudents,
    updateStudent:updateStudent,
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}

export default StudentContextProvider;