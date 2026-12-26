import { StatusBar } from "expo-status-bar";
import { StyleSheet, View,Button } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createDrawerNavigator,
  createDrawerScreen,
} from '@react-navigation/drawer';

import FavoritesScreen from "./screens/FavoritesScreen";

import CategoriesScreen from "./screens/CategoriesScreen";
import MealsOverView from "./screens/MealsOverView";
import MealDetailsScreen from "./screens/MealsDetailsScreen";
import FavoriteContextProvider from "./store/context/favourite-context";

const Stack = createNativeStackNavigator();
const Drawer =createDrawerNavigator();




function DrawerNavigator(){
  return(
    <Drawer.Navigator>
      <Drawer.Screen name='Categories' component={CategoriesScreen}/>
      <Drawer.Screen name='Favorites' component={FavoritesScreen}/>
    </Drawer.Navigator>
  )
}




export default function App() {


  return (
    <>
      <StatusBar style="light" />
      <FavoriteContextProvider>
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
            component={DrawerNavigator}   
            options={{
            
              headerShown:false
            }
            }         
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
      </FavoriteContextProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
  
    flex: 1,
  },
});
