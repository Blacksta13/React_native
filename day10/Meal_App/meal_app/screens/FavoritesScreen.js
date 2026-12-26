import { Text, View,StyleSheet,FlatList  } from 'react-native';
import { useContext } from 'react';

import { FavoritesContext } from '../store/context/favourite-context';
import { MEALS } from '../data/dummy-data';
import MealItem from '../component/MealItem';

function FavoritesScreen() {

  const FavouriteMealsCtx = useContext(FavoritesContext);

  // Step 2: Filter meals using favourite IDs
  const favouriteMeals =MEALS.filter((meal) =>{
    return FavouriteMealsCtx.ids.includes(meal.id);
  });

    // Step 3: Render each favourite meal
    function renderMealItem(itemData){
      const item =itemData.item;

      return (
      <MealItem
        id={item.id}
        title={item.title}
        imageUrl={item.imageUrl}
        duration={item.duration}
        complexity={item.complexity}
        affordability={item.affordability}
      />
    );
    }
 return (
    <View style={styles.container}>

      <FlatList
        data={favouriteMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            You have no favourite meals yet!
          </Text>
        }
      />

    </View>
  );
}

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  emptyText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 30,
  },
});