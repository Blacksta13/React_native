import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function StudentCard({ student, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.details}>
        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.email}>{student.email}</Text>
        <Text style={styles.detail}>Course: {student.course}</Text>
        <Text style={styles.detail}>Age: {student.age}</Text>
        <Text style={styles.detail}>ID: {student.id}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => onDelete(student.id)}
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.deleteButtonPressed,
        ]}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EAF1',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 12,
    padding: 16,
  },
  details: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    color: '#172033',
    fontSize: 16,
    fontWeight: '600',
  },
  email: {
    color: '#687386',
    fontSize: 14,
    marginTop: 4,
  },
  detail: {
    color: '#8791A1',
    fontSize: 12,
    marginTop: 6,
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    borderRadius: 9,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  deleteButtonPressed: {
    opacity: 0.65,
  },
  deleteButtonText: {
    color: '#B42318',
    fontSize: 14,
    fontWeight: '600',
  },
});