import {View, Text, StyleSheet, FlatList} from "react-native";
import Colors from "../../constants/colors";
import colors from "../../constants/colors";
function GuessLogItem({roundNumber, guess}) {
    return (
       <View style={styles.listItem}>
  <Text style={styles.itemText}>#{roundNumber}</Text>

  <Text style={styles.guessText}>
    Opponent's Guess: {guess}
  </Text>
</View>
    );
}
export default GuessLogItem;

const styles = StyleSheet.create({
    guessText: {
  color: colors.TextLight,
  fontSize: 16,
  flex: 1,
  textAlign: "right",
  marginLeft: 8,
},

    listItem: {
        borderColor: colors.Primary101,
        borderWidth: 1,
        borderRadius: 8,
        marginVertical: 8,
       
        padding: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: colors.Primary500,
        
        elevation: 4,
        shadowColor: "black",
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 6,
        shadowOpacity: 0.25,

    },
    itemText: {
        color: colors.TextLight,
        fontSize: 16,
    },  
})