import { FlatList } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../component/CategoryGridTile";
import { useNavigation } from "@react-navigation/native";

function CategoriesScreen({Navigation}) {
    const navigation = useNavigation();

    function renderCategoryItem(itemData) {

    function pressHandler() {
        navigation.navigate("MealsOverView",{categoryId: itemData.item.id});
            
        }
    
  return (
    <CategoryGridTile 
    title={itemData.item.title} 
    color={itemData.item.color} 
    onPress ={pressHandler}
    />
  );
}
  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoryItem}
      numColumns={2}
      backgroundColor="rgb(99, 34, 34)"
    />
  );
}
export default CategoriesScreen;
