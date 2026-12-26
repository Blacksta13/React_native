import { useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import StudentForm from '../components/students/StudentForm';
import ErrorOverlay from '../components/ui/ErrorOverlay';
import LoadingOverlay from '../components/ui/LoadingOverlay';
import { StudentContext } from '../store/student-context';
import { storeStudent,updateStudent } from '../util/http';

function ManageStudentScreen({ navigation }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState();

  const studentsCtx = useContext(StudentContext);

  function cancelHandler() {
    navigation.goBack();
  }

  async function confirmHandler(studentData) {
    setIsSubmitting(true);
    try {
      const id = await storeStudent(studentData);
      studentsCtx.addStudent({ ...studentData, id: id });
      navigation.goBack();
    } catch (error) {
      setError('Could not save student - please try again later!');
      setIsSubmitting(false);
    }
  }

  if (error && !isSubmitting) {
    return <ErrorOverlay message={error} />;
  }

  if (isSubmitting) {
    return <LoadingOverlay />;
  }

  return (
    <View style={styles.container}>
      <StudentForm onSubmit={confirmHandler} onCancel={cancelHandler} />
    </View>
  );
}

export default ManageStudentScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
});
