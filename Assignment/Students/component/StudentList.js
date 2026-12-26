import { FlatList, StyleSheet, Text } from 'react-native';
import StudentCard from './StudentCard';

export default function StudentList({
  students,
  onDelete,
  isLoading,
  error,
}) {
  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={
        students.length === 0 ? styles.emptyList : styles.listContent
      }
      data={students}
      keyExtractor={student => String(student.id)}
      renderItem={({ item }) => (
        <StudentCard student={item} onDelete={onDelete} />
      )}
      ListEmptyComponent={
        <Text style={styles.emptyMessage}>
          {isLoading
            ? 'Loading students...'
            : error || 'No students remaining.'}
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 14,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyMessage: {
    color: '#687386',
    textAlign: 'center',
  },
});