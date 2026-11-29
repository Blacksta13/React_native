import { View, Text, Pressable, StyleSheet } from "react-native";
import colors from "../../constants/colors";
// function PrimaryButton({props}){
//     return(
//         <View>
//             <Text>{props.children}</Text>
//         </View>
//     )
// }
function PrimaryButton({ children , onPress}) {
  function pressHandler() {
    console.log("pressed");
  }

  return (
    <View style={styles.buttonOuterContainer}>
      <Pressable
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerContainer, styles.pressed]
            : styles.buttonInnerContainer
        }
        //pressed
        onPress={onPress}
        android_ripple={{ color: colors.ButtonRipple }}
      >
        <Text style={styles.buttonText}>{children}</Text>
      </Pressable>
    </View>
  );
  
}
export default PrimaryButton;

const styles = StyleSheet.create({
  buttonOuterContainer: {
    borderRadius: 28,
    margin: 4,
    overflow: "hidden", // for clipping when the effect goes outside of that container
  },
  buttonInnerContainer: {
    backgroundColor: colors.ButtonBackground,
    borderRadius: 28,
    paddingVertical: 10,
    paddingHorizontal: 20,
    elevation: 2,
  },
  buttonText: {
    color: colors.TextLight,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.75,
  },
});
