import { View, Text, Pressable, StyleSheet } from "react-native";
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
        android_ripple={{ color: "#8e2b5b" }}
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
    backgroundColor: "#894767",
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 16,

    margin: 5,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
  pressed: {
    opacity: 0.75,
  },
});
