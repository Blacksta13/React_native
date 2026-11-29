import { StyleSheet, View } from "react-native";
import colors from "../../constants/colors";

function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export default Card;

const styles = StyleSheet.create({
  card: {
    
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.CardBorder,
    paddingVertical: 28,
    paddingHorizontal: 24,
    marginHorizontal: 24,
    alignItems: "center",
    elevation: 8,
    shadowColor: colors.Shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
  },
});
