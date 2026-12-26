import { StatusBar } from 'expo-status-bar';
import { useRef,useState } from 'react';
import { StyleSheet, Text, View , TextInput, Button, FlatList} from 'react-native';

export default function App() {
  const [enteredGoaltext, setEnteredGoalText] = useState('');
  const [courseGoals,setCourseGoals] = useState([]);
   /// to keep track of the number of goals added and removed from the list  
    const goalcounter = useRef(0);
//glovbal counter
 function addGoalsHandler(){
 /// to keep track of the number of goals added and removed from the list
 const number= ++goalcounter.current;
  setCourseGoals(currentCourseGoals =>
    [...currentCourseGoals,
      {
        
        text:enteredGoaltext,
      key: number.toString(), /// convtring number to string because key should be string in react native
    }
     ]);
     //test and key are like map key value pair in react native and it is used to track the list of items in react native

     /// it will clear the text input after adding the goal
     /// also noe react easly track which goal is added or removed by using key property
     
     setEnteredGoalText('');/// to empty the text input after adding the goal
 }
  return (
    <View style={styles.container}>
      <View style={styles.input}>
       <TextInput
       style={styles.TextInput}
        placeholder='Your course goal!'
        onChangeText={setEnteredGoalText}
        value={enteredGoaltext}
       />
       <Button title='add goal' onPress={addGoalsHandler}/>
       </View >
       <View style={styles.goalsContainer}>
        <FlatList 
        data ={courseGoals}
      
        renderItem={(itemData) => {
          return(
            <View style ={styles.goalItem}>

              <Text style={styles.goalText}>{itemData.item.key}.{itemData.item.text}</Text>
              </View> 
          );
          }}
          keyExtractor={(item) => {// for extract the key and its index from the item and index of the array
          return item.key;
          }}
          />
</View>
</View>
  )}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  
    padding: 20,
    marginTop:40,
    
  },
  input: {
    flexDirection:'row',
    justifyContent:'space-between',
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  TextInput:{
    width:'80%',
    borderColor: '#ccc',
    borderWidth: 1,
    marginRight: 8,
    padding: 8,
  },
  goalsContainer:{
    flex :1,
    marginTop: 46,
  },
  goalItem:{
    margin: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc',
  },
  goalText:{
    color:'white',
  }

})