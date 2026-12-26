import { Button, View } from "react-native";

function StudentItem({ name, email, id, onDelete }) {
  return (
    <View style={styles.item}>
      <Text>Name: {name}</Text>
      <Text>Email: {email}</Text>
      <Text>ID: {id}</Text>

      <Button title="Delete" onPress={onDelete} />
    </View>
  );
}
const styles = StyleSheet.create({
  item: {
    gap: 6,
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
});
export default StudentItem;
