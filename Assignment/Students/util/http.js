const DB_URL= "https://temp-practice-6c305-default-rtdb.firebaseio.com";

export async function fetchStudents(){
    const response = await fetch(DB_URL + "/students.json");
    const data = await response.json();
    console.log(data);
    return data;

}