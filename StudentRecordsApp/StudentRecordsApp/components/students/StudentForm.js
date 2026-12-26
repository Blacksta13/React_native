
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Button,
  ScrollView,
} from "react-native";

import Input from "./Input";

function StudentForm({ onSubmit, onCancel }) {

  const [inputs, setInputs] = useState({
    name: {
      value: "",
      isValid: true,
    },
    email: {
      value: "",
      isValid: true,
    },
    course: {
      value: "",
      isValid: true,
    },
    age: {
      value: "",
      isValid: true,
    },
  });

  function inputChangedHandler(inputIdentifier, enteredValue) {

    setInputs((currentInputs) => ({
      ...currentInputs,
      [inputIdentifier]: {
        value: enteredValue,
        isValid: true,
      },
    }));
  }

  function submitHandler() {

    const studentData = {
      name: inputs.name.value,
      email: inputs.email.value,
      course: inputs.course.value,
      age: Number(inputs.age.value),
    };

    // Validation
    const validity = {
      name: studentData.name.trim().length > 0,

      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentData.email),

      course: studentData.course.trim().length > 0,

      age:
        !isNaN(studentData.age) &&
        studentData.age >= 1 &&
        studentData.age <= 120,
    };

    // Check whether all fields are valid
    if (!Object.values(validity).every(Boolean)) {

      setInputs((currentInputs) => ({
        name: {
          ...currentInputs.name,
          isValid: validity.name,
        },
        email: {
          ...currentInputs.email,
          isValid: validity.email,
        },
        course: {
          ...currentInputs.course,
          isValid: validity.course,
        },
        age: {
          ...currentInputs.age,
          isValid: validity.age,
        },
      }));

      return;
    }

    // Send data to parent component
    onSubmit(studentData);
  }

  // This must be outside submitHandler()
  const formIsInvalid = Object.values(inputs).some(
    (input) => !input.isValid
  );

  return (
    <ScrollView>
      <View style={styles.form}>

        <Text style={styles.title}>
          Student Details
        </Text>

        <Input
          label="Student Name"
          invalid={!inputs.name.isValid}
          textInputConfig={{
            placeholder: "Enter student name",
            value: inputs.name.value,
            onChangeText: (value) =>
              inputChangedHandler("name", value),
          }}
        />

        <Input
          label="Email"
          invalid={!inputs.email.isValid}
          textInputConfig={{
            placeholder: "Enter email",
            keyboardType: "email-address",
            autoCapitalize: "none",
            value: inputs.email.value,
            onChangeText: (value) =>
              inputChangedHandler("email", value),
          }}
        />

        <Input
          label="Course"
          invalid={!inputs.course.isValid}
          textInputConfig={{
            placeholder: "Enter course",
            value: inputs.course.value,
            onChangeText: (value) =>
              inputChangedHandler("course", value),
          }}
        />

        <Input
          label="Age"
          invalid={!inputs.age.isValid}
          textInputConfig={{
            placeholder: "Enter age",
            keyboardType: "number-pad",
            value: inputs.age.value,
            onChangeText: (value) =>
              inputChangedHandler("age", value),
          }}
        />

        {formIsInvalid && (
          <Text style={styles.errorText}>
            Please check the highlighted fields.
          </Text>
        )}

        <View style={styles.buttons}>

          <View style={styles.button}>
            <Button
              title="Cancel"
              onPress={onCancel}
            />
          </View>

          <View style={styles.button}>
            <Button
              title="Save Student"
              onPress={submitHandler}
            />
          </View>

        </View>

      </View>
    </ScrollView>
  );
}

export default StudentForm;

const styles = StyleSheet.create({
  form: {
    flexGrow: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
    textAlign: "center",
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  button: {
    flex: 1,
    marginHorizontal: 6,
  },

  errorText: {
    color: "red",
    textAlign: "center",
    margin: 8,
  },
});
