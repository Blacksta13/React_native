import { useContext } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { StudentContext } from '../store/student-context';

function AllStudentsScreen() {
  const studentsCtx = useContext(StudentContext);

  function renderStudentItem(itemData) {
    const student = itemData.item;

    return (
      <View style={styles.studentItem}>
        <Text style={styles.name}>{student.name}</Text>
        <Text>Email: {student.email}</Text>
        <Text>Course: {student.course}</Text>
        <Text>Age: {student.age}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={studentsCtx.students}
        keyExtractor={(item) => item.id}
        renderItem={renderStudentItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No students added yet.</Text>
        }
      />
    </View>
  );
}

export default AllStudentsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#ffffff' },
  studentItem: {
    backgroundColor: '#eeeeee',
    padding: 16,
    marginVertical: 8,
    borderRadius: 8,
  },
  name: { fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: 'gray',
  },
});
