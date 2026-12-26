import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

import StudentInput from './component/StudentInput';
import StudentList from './component/StudentList';
import { useStudent } from './hooks/useStudent';
import { styles } from './styles/app.styles';

export default function App() {
  const {
    students,
    addStudent,
    deleteStudent,
    isLoading,
    error,
  } = useStudent();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.title}>Students</Text>
        <Text style={styles.subtitle}>Manage your student list</Text>
      </View>

      <StudentList
        students={students}
        onDelete={deleteStudent}
        isLoading={isLoading}
        error={error}
      />

      <View style={styles.formCard}>
        <Text style={styles.formTitle}>Student input</Text>
        <StudentInput onAddStudent={addStudent} />
      </View>
    </View>
  );
}