import React from "react";
import {View, Text, Pressable} from "react-native";
function Student(props) {
  
  return (
    <View>
        <Text>{props.name}</Text>
      <Pressable onPress={props.showMessage}>
        <Text>Greeting</Text>
      </Pressable>
    </View>
  );
}

export default Student;
