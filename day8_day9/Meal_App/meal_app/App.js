import { StatusBar } from "expo-status-bar";
import { StyleSheet, View,Button } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createDrawerNavigator,
  createDrawerScreen,
} from '@react-navigation/drawer';


import CategoriesScreen from "./screens/CategoriesScreen";
import MealsOverView from "./screens/MealsOverView";
import MealDetailsScreen from "./screens/MealsDetailsScreen";

const Stack = createNativeStackNavigator();




export default function App() {


  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
        screenOptions={{
    headerStyle: { backgroundColor: "#4E342E" },
    headerTintColor: "rgb(254, 251, 251)",
    contentStyle: { backgroundColor: "#5f5345" },
  }}
        >  
          <Stack.Screen
            name="MealCategories"
            component={CategoriesScreen}            
          />
          <Stack.Screen
            name="MealsOverView"
            component={MealsOverView}
            
          />
          <Stack.Screen name="MealDetails" 
          component={MealDetailsScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
  
    flex: 1,
  },
});
