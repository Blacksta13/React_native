import { TextInput, View, StyleSheet, Text, Alert } from "react-native";
import PrimaryButton from "../component/PrimaryButton";
import { useState } from "react";

function StartGameScreen() {
  const [randomNumber, setRandomNumber] = useState(randomNumberGenerator());

  const [enteredNumber, setEnteredNumber] = useState(""); // all inputs are string if they no still
  function numberInputHandler(enteredText) {
    setEnteredNumber(enteredText);
  }
  function confirmInputHandler() {
    const number = parseInt(enteredNumber);
    if (enteredNumber !== "" && !isNaN(number) && number >= 1 && number <= 99) {
      if (number === randomNumber) {
        Alert.alert(
          "You Guessed right",
          "You have guessed completely right You Hack the game",
          [{ text: "Okey", style: "destructive", onPress: resetInputhandler }],
        );
        console.log("you guessed right");
      } else {
       Alert.alert(
          "You Guessed Wrong",
          "You have guessed Wrong, bro!!!",
          [{ text: "Okey", style: "destructive", onPress: resetInputhandler }],
        );
        console.log("you guessed wrong");
      }
    } else {
      Alert.alert(
          "Invalid number",
          " number should be between 1 to 99",
          [{ text: "Okey", style: "destructive", onPress: resetInputhandler }],
        );
      console.log("enter the valid number");
    }
  }
  function resetInputhandler() {
    setEnteredNumber("");
  }
  function randomNumberGenerator() {
    const randomNumber = Math.floor(Math.random() * 99) + 1;
    return randomNumber;
  }
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.numberInput}
        maxLength={2}
        keyboardType="number-pad"
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={numberInputHandler}
        value={enteredNumber}
      />
      <View style={styles.buttonsContainer}>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={resetInputhandler}>Reset</PrimaryButton>
        </View>
        <View style={styles.buttonContainer}>
          <PrimaryButton onPress={confirmInputHandler}>Confirm</PrimaryButton>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    marginTop: 50,
    marginHorizontal: 24,
    backgroundColor: "#782950",
    borderRadius: 8,
    elevation: 4,
    shadowColor: "black",
    shadowOffset: { width: 10, height: 20 },
    shadowRadius: 6,
    shadowOpacity: 0.25,
  },
  numberInput: {
    height: 60,
    width: 60,
    borderColor: "#ddb52f",
    borderBottomWidth: 2,
    fontSize: 32,
    color: "#ddb52f",
    fontWeight: "bold",
    textAlign: "center",
    alignSelf: "center",
  },
  buttonsContainer: {
    flexDirection: "row",
  },
  buttonContainer: {
    flex: 1,
  },
});
export default StartGameScreen;
