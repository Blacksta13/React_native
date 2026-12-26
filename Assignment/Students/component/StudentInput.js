
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

function StudentInput({ onAddStudent }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  function handleConfirm() {

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanCourse = course.trim();
    const cleanAge = age.trim();
    if (!cleanName || !cleanEmail || !cleanCourse|| !cleanAge) {
      setError("Please enter  all details.");
      return;
    }

    // Send data to parent
    onAddStudent({
      name: cleanName,
      email: cleanEmail,
      course:cleanCourse,
      age : cleanAge,
    });

    // Clear inputs
    setName("");
    setEmail("");
     setCourse("");
    setAge("");
    setError("");
  }

  function handleClear() {
    setName("");
    setEmail("");
    setCourse("");
    setAge("");
    setError("");
  }

  return (
    <View>

      <TextInput
        placeholder="Enter student name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Enter student email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Enter student course"
        value={email}
        onChangeText={setCourse}
      />
      <TextInput
        placeholder="Enter student age"
        value={email}
        onChangeText={setAge}
      />

      {error ? <Text>{error}</Text> : null}

      <Button
        title="Submit"
        onPress={handleConfirm}
      />

      <Button
        title="Clear"
        onPress={handleClear}
      />

    </View>
  );
}

export default StudentInput;
