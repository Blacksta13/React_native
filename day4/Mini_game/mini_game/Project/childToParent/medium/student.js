import {View, Text, Pressable, TextInput} from "react-native";
import 
function student(props){

function buttonHandler(){
    props.sendName("sudarshan");
}
    return(
        <View>
          
            <Pressable onPress={buttonHandler}>
                <Text>send name</Text>
            </Pressable>
        </View>
    );
}
export default student;