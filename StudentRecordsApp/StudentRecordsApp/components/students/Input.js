
import { View, Text, TextInput, StyleSheet } from 'react-native';

function Input({ label, invalid, textInputConfig }) {

  const inputStyles = [styles.input];

  if (invalid) {
    inputStyles.push(styles.invalidInput);
  }

  return (
    <View style={styles.inputContainer}>

      <Text style={[styles.label, invalid && styles.invalidLabel]}>
        {label}
      </Text>

      <TextInput
        style={inputStyles}
        {...textInputConfig}
      />

    </View>
  );
}

export default Input;

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 8,
  },

  label: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333333',
  },

  input: {
    backgroundColor: '#eeeeee',
    padding: 10,
    borderRadius: 6,
    fontSize: 16,
  },

  invalidInput: {
    backgroundColor: '#ffcccc',
  },

  invalidLabel: {
    color: 'red',
  },
});
