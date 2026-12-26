import { View, Text, Image, StyleSheet, ScrollView, Button } from "react-native";
import { MEALS } from "../data/dummy-data";
import MealsMicroDetails from "../component/MealsMicroDetails";
import List from "../component/List";
import { useLayoutEffect } from "react";
import IconButton from "../component/IconButton";


function MealDetailsScreen({ route,navigation }) {

  const mealId = route.params.mealId;
  const selectedMeal = MEALS.find((meals) => meals.id === mealId);
    function headerButtonHandler(){
        console.log('pressed');
    }

    useLayoutEffect(()=>{
        navigation.setOptions({
            headerRight :() =>{
                return <IconButton onPress={headerButtonHandler}/>
            }
        });
    },[navigation]);
  return (
    <View style={Styles.outerContainer}>
      <ScrollView>
        <View>
          <Image source={{ uri: selectedMeal.imageUrl }} style={Styles.image} />
        </View>
        <View>
          <Text style={Styles.title}>{selectedMeal.title}</Text>
          <MealsMicroDetails
            duration={selectedMeal.duration}
            complexity={selectedMeal.complexity}
            affordability={selectedMeal.affordability}
            textStyle={Styles.detailsText}
          />
        </View>

        <View>
          <Text style={Styles.subTitle}>Ingredients</Text>
          <List data={selectedMeal.ingredients} />
        </View>
        <View>
          <Text style={Styles.subTitle}>Steps</Text>
          <List data={selectedMeal.steps} />
        </View>
      </ScrollView>
    </View>
  );
}

export default MealDetailsScreen;

const Styles = StyleSheet.create({
  outerContainer: {
    margin: 10,
    padding: 2,
  },
  image: {
    width: "100%",
    height: 350,
    margin: 20,
  },
  title: {
    fontWeight: "bold",
    fontsize: 24,
    margin: 8,
    textAlign: "center",
    color: "white",
  },
  detailsText: {
    color: "white",
  },
  subTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    padding: 5,
    margin: 8,
    borderBottomColor: "white",
    borderBottomWidth: 2,
  },
  subTitleContainer: {
    borderBottomColor: "white",
    borderBottomWidth: 2,
    marginHorizontal: 24,
    marginVertical: 4,
  },
});
