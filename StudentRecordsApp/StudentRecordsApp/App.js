import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import StudentsScreen from './screens/StudentsScreen';
import ManageStudentScreen from './screens/ManageStudentScreen';
import AllStudentsScreen from './screens/AllStudentsScreen';
import StudentContextProvider from './store/student-context';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <StudentContextProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Students" component={StudentsScreen} />
            <Stack.Screen
              name="ManageStudent"
              component={ManageStudentScreen}
              options={{ title: 'Add Student', presentation: 'modal' }}
            />
            <Stack.Screen
              name="AllStudentsScreen"
              component={AllStudentsScreen}
              options={{ title: 'All Students' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </StudentContextProvider>
    </>
  );
}
