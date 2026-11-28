import React from "react";
import Student from "./Student";
function app() {
  const studentName = "sudarshan";

  function showMessage() {
    console.log("Welcom to react native");
  }
  return <Student name={studentName} message={showMessage} />;
}
export default App;
