
import {
  Text,
  StyleSheet,
  View,
  Alert,
  FlatList,
  useWindowDimensions,
} from "react-native";

import { useState, useEffect } from "react";

import Title from "../component/UI/Title";
import NumberContainer from "../component/Game/NumberContainer";
import PrimaryButton from "../component/UI/PrimaryButton";
import Card from "../component/UI/cards";
import colors from "../constants/colors";
import GuessLogItem from "../component/Game/GuessLogItem";

function GameScreen({ userNumber, onGameOver }) {

  // Initial range
  const [minNumber, setMinNumber] = useState(1);
  const [maxNumber, setMaxNumber] = useState(99);

  // Screen dimensions
  const { width, height } = useWindowDimensions();

  const isSmallWidth = width < 380;
  const isShortScreen = height < 500;

  // Generate random number excluding user's number
  function generateRandomBetween(min, max, exclude) {
    const candidates = [];

    for (let number = min; number <= max; number++) {
      if (number !== exclude) {
        candidates.push(number);
      }
    }

    if (candidates.length === 0) return null;

    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  // Initial computer guess
  const initialGuess = generateRandomBetween(1, 99, userNumber);

  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [guessRounds, setGuessRounds] = useState([initialGuess]);

  // Check whether computer guessed correctly
  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver();
    }
  }, [currentGuess, userNumber, onGameOver]);

  // Handle higher or lower button
  function nextGuessHandler(direction) {

    if (
      (direction === "lower" && currentGuess < userNumber) ||
      (direction === "greater" && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", "You know that this is wrong...", [
        { text: "Sorry!", style: "cancel" },
      ]);
      return;
    }

    let updatedMin = minNumber;
    let updatedMax = maxNumber;

    if (direction === "lower") {
      updatedMax = currentGuess - 1;
      setMaxNumber(updatedMax);
    } else {
      updatedMin = currentGuess + 1;
      setMinNumber(updatedMin);
    }

    const newRndNumber = generateRandomBetween(
      updatedMin,
      updatedMax,
      currentGuess
    );

    if (newRndNumber === userNumber) {
      Alert.alert("I win!", `I guessed your number: ${newRndNumber}`, [
        {
          text: "Play again",
          onPress: onGameOver,
        },
      ]);
      return;
    }

    setCurrentGuess(newRndNumber);
    setGuessRounds((prevRounds) => [...prevRounds, newRndNumber]);
  }

  return (
    <View style={styles.screen}>

      {/* Game Card */}
      <Card
        style={{
          paddingVertical: isShortScreen ? 12 : 28,
          paddingHorizontal: isSmallWidth ? 12 : 24,
          marginHorizontal: isSmallWidth ? 12 : 24,
        }}
      >
        <View style={styles.content}>
          <Title>Game Screen</Title>

          <NumberContainer>{currentGuess}</NumberContainer>

          <Text style={styles.label}>Opponent's Guess</Text>

          <View style={styles.controls}>
            <Text style={styles.instructionText}>
              Higher or lower?
            </Text>

            <View style={styles.buttonsContainer}>
              <View style={styles.buttonContainer}>
                <PrimaryButton
                  onPress={nextGuessHandler.bind(this, "lower")}
                >
                  -
                </PrimaryButton>
              </View>

              <View style={styles.buttonContainer}>
                <PrimaryButton
                  onPress={nextGuessHandler.bind(this, "greater")}
                >
                  +
                </PrimaryButton>
              </View>
            </View>
          </View>

          <Text style={styles.logText}>Log Of Rounds</Text>

          <Text style={styles.logText}>
            Number of guesses: {guessRounds.length}
          </Text>
        </View>
      </Card>

      {/* Guess History - Separate FlatList */}
      <View
        style={[
          styles.listContainer,
          {
            marginHorizontal: isSmallWidth ? 4 : 24,
            marginTop: isShortScreen ? 4 : 10,
          },
        ]}
      >
        <FlatList
          data={guessRounds}
          renderItem={(itemData) => (
            <GuessLogItem
              roundNumber={guessRounds.length - itemData.index}
              guess={itemData.item}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContent}
        />
      </View>

    </View>
  );
}

export default GameScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
  },

  listContainer: {
    flex: 1,
    marginHorizontal: 24,
    marginTop: 10,
    alignSelf: "stretch",
  },

  listContent: {
    paddingBottom: 20,
  },

  label: {
    color: colors.TextMuted,
    fontSize: 16,
    marginBottom: 20,
  },

  controls: {
    alignItems: "center",
    alignSelf: "stretch",
  },

  instructionText: {
    color: colors.TextLight,
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 12,
    paddingHorizontal: 24,
  },

  buttonsContainer: {
    flexDirection: "row",
    alignSelf: "stretch",
  },

  buttonContainer: {
    flex: 1,
  },

  logText: {
    color: colors.TextMuted,
    fontSize: 14,
    marginTop: 24,
  },
});
