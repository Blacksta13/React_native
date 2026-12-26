import { View, Text, FlatList, StyleSheet } from "react-native";
import { CATEGORIES, MEALS } from "../data/dummy-data"; //here we are importing the meals data from the dummy data file to use it in the meals overview screen
import MealItem from "../component/MealItem"; //here we are importing the meal item component to use it in the meals overview screen
import { useLayoutEffect } from "react";







function MealsOverView({ route, navigation }) {
  // 1. Receive category ID from navigation
  const catId = route.params.categoryId;

  useLayoutEffect(() => {
    const categoryTitle = CATEGORIES.find(
      (category) => category.id === catId,
    ).title;
    navigation.setOptions({
      title: categoryTitle,
    });
  }, [catId, navigation]);
  // 2. Filter meals belonging to this category
  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(catId) >= 0;
  });
  // 3. Render each meal
  function renderMealItem(itemData) {
    const item = itemData.item;
    const mealItemProps = {
        id :item.id,
      title: item.title,
      imageUrl: item.imageUrl,
      duration: item.duration,
      complexity: item.complexity,
      affordability: item.affordability,
    };
    return (
      <MealItem {...mealItemProps} />
      /*    Title={item.title}
        imageUrl={item.imageUrl}
        duration={item.duration}
        complexity={item.complexity}
        affordability={item.affordability}
     */
    );
  }
  // 4. Display filtered meals
  return (
    <View style={styles.container}>
      <FlatList
        data={displayedMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
    </View>
  );
}
export default MealsOverView;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#C0C0C0",
    alignContent: "center",
    justifyContent: "center",
  },
});
