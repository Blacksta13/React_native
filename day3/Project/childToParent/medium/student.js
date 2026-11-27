import { View, Text, Pressable, TextInput } from "react-native";

function student(props) {
  return (
    <View>
      <TextInput
        placeholder="Enter your name"
        // What event handler should you use?
        onChangeText={props.onNameChange}
      />
    </View>
  );
}
export default student;
