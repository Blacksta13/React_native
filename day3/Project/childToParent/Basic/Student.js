import {View, Text, Pressable} from "react-native";

function Student(props){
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
export default Student;