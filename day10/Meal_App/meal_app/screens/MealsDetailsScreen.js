import { useLayoutEffect, useContext } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

import IconButton from '../component/IconButton';
import List from '../component/MealDetails/List';
import Subtitle from '../component/MealDetails/Subtitle';
import MealsMicroDetails from '../component/MealsMicroDetails';
import { MEALS } from '../data/dummy-data';
import { FavoritesContext } from '../store/context/favourite-context';

function MealDetailScreen({ route, navigation }) {
  const mealId = route.params.mealId;
  const FavoriteMealsCtx = useContext(FavoritesContext);
  

  const selectedMeal = MEALS.find((meal) => meal.id === mealId);

  const mealsFavourite = FavoriteMealsCtx.ids.includes(mealId);

  function headerButtonPressHandler() {
    if(mealsFavourite){
      FavoriteMealsCtx.removeFavorite(mealId);
    }else{
      FavoriteMealsCtx.addFavorite(mealId);

    }
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return (
          <IconButton
            icon={mealsFavourite ? 'star' :'star-outline'}
            color="white"
            onPress={headerButtonPressHandler}
          />
        );
      },
    });
  }, [navigation, headerButtonPressHandler]);

  return (
    <ScrollView style={styles.rootContainer}>
      <View style >
      <Image style={styles.image} source={{ uri: selectedMeal.imageUrl }} />
      <Text style={styles.title}>{selectedMeal.title}</Text>
      <MealsMicroDetails
        duration={selectedMeal.duration}
        complexity={selectedMeal.complexity}
        affordability={selectedMeal.affordability}
        textStyle={styles.detailText}
      />
      <View style={styles.listOuterContainer}>
        <View style={styles.listContainer}>
          <Subtitle>Ingredients</Subtitle>
          <List data={selectedMeal.ingredients} />
          <Subtitle>Steps</Subtitle>
          <List data={selectedMeal.steps} />
        </View>
      </View>
      </View>
    </ScrollView>
  );
}

export default MealDetailScreen;

const styles = StyleSheet.create({
  rootContainer: {
    marginBottom: 32,
     padding:20,
  },
  image: {
    width: '100%',
    height: 350,
   borderRadius:20,
   borderWidth:2,
   borderColor:'white',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
    margin: 8,
    textAlign: 'center',
    color: 'white',
  },
  detailText: {
    color: 'white',
  },
  listOuterContainer: {
    alignItems: 'center',
  },
  listContainer: {
    width: '80%',
  },
});