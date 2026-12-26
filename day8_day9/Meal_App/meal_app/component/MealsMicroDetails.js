
import { View, Text, StyleSheet, } from "react-native";

function MealsMicroDetails({
  duration,
  complexity,
  affordability,
}) {
  return (
    <View style={styles.details}>
      <Text style={styles.detailsItem}>
        {duration} min
      </Text>

      <Text style={styles.detailsItem}>
        {complexity.toUpperCase()}
      </Text>

      <Text style={styles.detailsItem}>
        {affordability.toUpperCase()}
      </Text>
    </View>
  );
}

export default MealsMicroDetails;

const styles = StyleSheet.create({
  details: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },

  detailsItem: {
    fontSize: 12,
    color: "#444",
  },
});
