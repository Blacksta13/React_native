import Student from "./Student";
import {View, Text} from "react-native";

function App(){

    function getStudent(name){
        console.log("student name is:"+ name);
    }
    return(
        <View>
            <Student sendName = {getStudent}/>
        </View>
    );
}
export default App;