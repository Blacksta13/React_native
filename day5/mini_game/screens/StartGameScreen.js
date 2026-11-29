import {
  TextInput,
  View,
  StyleSheet,
  Text,
  Alert,
  useWindowDimensions,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import Title from "../component/UI/Title";
import PrimaryButton from '../component/UI/PrimaryButton';
import { useState } from "react";
import colors from "../constants/colors";
 import Card from "../component/UI/cards";
function StartGameScreen({ onPickNumber }) {
  const [enteredNumber, setEnteredNumber] = useState(""); // all inputs are string if they no still
  
  const deviceWidth = useWindowDimensions().width;
const { width, height } = useWindowDimensions();
const isSmallWidth = width < 380;
const isShortScreen = height < 380;

  function numberInputHandler(enteredText) {
    setEnteredNumber(enteredText);
  }

  function confirmInputHandler() {
    const number = parseInt(enteredNumber);

    if (enteredNumber !== "" && !isNaN(number) && number >= 1 && number <= 99) {
      onPickNumber(number);
    } else {
      Alert.alert("Invalid number", "Number should be between 1 and 99", [
        { text: "Okay", style: "destructive", onPress: resetInputhandler },
      ]);
      console.log("enter the valid number");
    }
  }
  function resetInputhandler() {
    setEnteredNumber("");
  }
  return (
     <KeyboardAvoidingView
  style={styles.keyboardContainer}
  behavior={Platform.OS === "ios" ? "padding" : "height"}
>
  <ScrollView
    contentContainerStyle={styles.scrollContent}
    keyboardShouldPersistTaps="handled"
    showsVerticalScrollIndicator={false}
  >
    
    <View style={styles.screen}>
      <View style={styles.titleContainer}>
        <Title>Guess My Number</Title>
      </View>
      <Card
      style={{
         paddingVertical: isShortScreen ? 12 : 28,
    paddingHorizontal: isSmallWidth ? 16 : 24,
    marginHorizontal: isSmallWidth ? 12 : 24,
      }}
      >
        <Text style={styles.instructionText}>Enter a Number</Text>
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
      </Card>
    </View>
  </ScrollView>
</KeyboardAvoidingView>
  
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
  flex: 1,
},
scrollContent: {
  flexGrow: 1,
},
  screen: {
    flex: 1,
    justifyContent: "center",
     paddingVertical: 12,
  },
  titleContainer: {
    marginHorizontal: 24,
    marginBottom: 24,
  },
  instructionText: {
    color: colors.Accent101,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
  },
  numberInput: {
    height: 60,
    width: 64,
    borderColor: colors.Accent101,
    borderBottomWidth: 2,
    fontSize: 32,
    color: colors.Accent101,
    fontWeight: "bold",
    textAlign: "center",
    alignSelf: "center",
    marginVertical: 8,
  },
  buttonsContainer: {
    flexDirection: "row",
    alignSelf: "stretch",
    marginTop: 16,
  },
  buttonContainer: {
    flex: 1,
  },
});
export default StartGameScreen;
