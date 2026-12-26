import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Pressable,
  Platform,
} from "react-native";
import MealsMicroDetails from './MealsMicroDetails';
import { useNavigation } from "@react-navigation/native";

function MealItem({
  id,
  title,
  imageUrl,
  duration,
  complexity,
  affordability,
}) {
  /// here we saying like by using navigation  navigate to new page mealDetails when you come and pree
  /// image of any item on mealitem screen here whenever we tap on mealcategory  then meals detail pge is opening but after backpress we goes to actual meal page
  /// to happen it on press this logic we will add all this logic in a function an call that function on presss
  /// that function is "selectMealItemHandler"
  const navigation = useNavigation();
  function selectMealHandler() {
    navigation.navigate("MealDetails", {
      mealId: id,
    });
  }

  return (
    <View style={styles.mealItem}>
      <Pressable
        android_ripple={{ color: "rgba(0, 0, 0, 0.12)" }}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        onPress={selectMealHandler}
      >
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
        <Text style={styles.title}>{title}</Text>
        <MealsMicroDetails
          duration={duration}
          complexity={complexity}
          affordability={affordability}
        />
      </Pressable>
    </View>
  );
}
export default MealItem;
const styles = StyleSheet.create({
  mealItem: {
    marginHorizontal: 8,
    marginVertical: 10,
    borderRadius: 16,
    backgroundColor: "#fff",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
  card: {
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  pressed: {
    opacity: 0.85,
  },
  image: {
    width: "100%",
    height: 210,
  },
  title: {
    width: "100%",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 20,
    padding: 12,
  },
});
