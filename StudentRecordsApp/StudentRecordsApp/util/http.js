import axios from 'axios';

const BACKEND_URL = 'https://temp-practice-6c305-default-rtdb.firebaseio.com';

export async function storeStudent(studentData) {
  const response = await axios.post(BACKEND_URL + '/students.json', studentData);
  const id = response.data.name;
  return id;
}

export async function fetchStudents() {
  const response = await axios.get(BACKEND_URL + '/students.json');

  const students = [];

  for (const key in response.data) {
    const studentObj = {
      id: key,
      name: response.data[key].name,
      email: response.data[key].email,
      course: response.data[key].course,
      age: response.data[key].age,
    };
    students.push(studentObj);
  }

  return students;
}
export function updateStudent(id, studentData){
 return axios.put(BACKEND_URL+`/students/${id}.json`,studentData) ;
}