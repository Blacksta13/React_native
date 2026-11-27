import Student from "./student";
import { View, Text } from "react-native";
import { useState } from "react";
function App() {
  const [enteredname, setEnteredName] = useState("");
  function nameInputHandler(name) {
    setEnteredName(name);
  }
  return (
    <View>
      <Student onNamechange={nameInputHandler} />
    </View>
  );
}
