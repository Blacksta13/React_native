import { useContext, useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View, Pressable } from 'react-native';

import ErrorOverlay from '../components/ui/ErrorOverlay';
import LoadingOverlay from '../components/ui/LoadingOverlay';
import { StudentContext } from '../store/student-context';
import { fetchStudents } from '../util/http';


function StudentsScreen({ navigation }) {
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState();

  const studentsCtx = useContext(StudentContext);

  useEffect(() => {
    async function getStudents() {
      setIsFetching(true);
      try {
        const students = await fetchStudents();
        studentsCtx.setStudents(students);
      } catch (error) {
        setError('Could not fetch students!');
      }[]
      setIsFetching(false);
    }

    getStudents();
  }, []);

  function addStudentHandler() {
    navigation.navigate('ManageStudent');
  }

  function renderStudentItem(itemData) {
    const student = itemData.item;

    return (
      <Pressable 
      onPress={()=> navigation.navigate('ManageStudent',{studentId: student.id})}>

<View style={styles.studentItem}>
        <Text style={styles.name}>{student.name}</Text>
        <Text>Email: {student.email}</Text>
        <Text>Course: {student.course}</Text>
        <Text>Age: {student.age}</Text>
      </View>
      </Pressable>

      
    );
  }

  if (error && !isFetching) {
    return <ErrorOverlay message={error} />;
  }

  if (isFetching) {
    return <LoadingOverlay />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Management</Text>

      <Button title="Add New Student" onPress={addStudentHandler} />
      <Button
        title="View All Students"
        onPress={() => navigation.navigate('AllStudentsScreen')}
      />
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

export default StudentsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#ffffff' },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
  },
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
