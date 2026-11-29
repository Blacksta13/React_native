import { Text, View, StyleSheet, Image, useWindowDimensions } from "react-native";
import Card from "../component/UI/cards";
import PrimaryButton from "../component/UI/PrimaryButton";
import colors from "../constants/colors";

function GameOverScreen({ onStartNewGame }) {
  const { width, height } = useWindowDimensions();
  const imageSize = Math.min(200, width * 0.55, height * 0.3);

  return (
    <View style={styles.screen}>
      <Card>
        <View
          style={[
            styles.imageContainer,
            {
              width: imageSize,
              height: imageSize,
              borderRadius: imageSize / 2,
            },
          ]}
        >
          <Image
            source={require("../assets/Image/1014.png")}
            resizeMode="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </View>

        <Text style={styles.text}>Game Over!</Text>

        <PrimaryButton onPress={onStartNewGame}>
          Start New Game
        </PrimaryButton>
      </Card>
    </View>
  );
}

export default GameOverScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
  },
  imageContainer: {
    borderWidth: 3,
    borderColor: colors.Accent101,
    overflow: "hidden",
    marginBottom: 20,
  },
  text: {
    color: colors.Accent101,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});