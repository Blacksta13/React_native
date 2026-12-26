import { Alert, StyleSheet, Text, View } from "react-native";
import Button from "../components/UI/Button";
import Input from "./Input";
import { useState } from "react";

function ExpenseForm({ submitButtonLabel, onCancle, onSubmit, defaultValues }) {
  const [inputValue, setInputValue] = useState({
    amount: {
      value: defaultValues ? defaultValues.amount.toString() : "",
      isValid: !!defaultValues,
    },
    date: {
      value: defaultValues ? getFormattedDate(defaultValues.date) : "",
      isValid: !!defaultValues,
    },
    description: {
      value: defaultValues ? defaultValues.description : "",
      isValid: !!defaultValues,
    },
  });

  function inputChangedHandler(inputIdentifier, enteredValue) {
    setInputValue((curInputValues) => {
      return {
        ...curInputValues,
        [inputIdentifier]: { value: enteredValue, isValid: true },
      };
    });
  }
  function submitHandler() {
    const expenseData = {
      description: inputValue.description.value,
      amount: +inputValue.amount.value,
      date: new Date(inputValue.date.value),
    };
    const amountIsValid = !isNaN(expenseData.amount) && expenseData.amount > 0;
    const dateIsValid = expenseData.date.toString() !== "Invalid Date";
    const descriptionIsValid = expenseData.description.trim().length > 0;
    if (!amountIsValid || !dateIsValid || !descriptionIsValid) {
      setInputValue((curInputValues) => ({
    amount: { value: curInputValues.amount.value, isValid: amountIsValid },
    date: { value: curInputValues.date.value, isValid: dateIsValid },
    description: {
      value: curInputValues.description.value,
      isValid: descriptionIsValid,
    },
  }));
  return;
    }
    onSubmit(expenseData);
    
  }
  const formIsInvalid = !inputValue.amount.isValid || !inputValue.date.isValid ||!inputValue.description.isValid;

  return (
    <View style={styles.form}>
      <Text style={styles.title}>Your Expense</Text>
      <View>
        <Input
          style={styles.rowInput}
          label="Amount"
          textInputConfig={{
            keyboardType: "decimal-pad",
            onChangeText: inputChangedHandler.bind(this, "amount"),
            value: inputValue.amount.value,
          }}
        />
        <Input
          style={styles.rowInput}
          label="Date"
          textInputConfig={{
            placeholder: "YYYY-MM-DD",
            maxLength: 10,
            onChangeText: inputChangedHandler.bind(this, "date"),
            value: inputValue.date.value,
          }}
        />
      </View>
      <Input
        label="Description"
        textInputConfig={{
          multiline: true,
          placeholder: "discription",
          onChangeText: inputChangedHandler.bind(this, "description"),
          value: inputValue.description.value,
          // autoCapitalize: 'none'
          // autoCorrect: false // default is true
        }}
      />
   {formIsInvalid &&
    (<Text>
    Invalid input values please check your inputs
    </Text>) }
      <View>
        <Button style={styles.button} mode="flat" onPress={onCancle}>
          Cancle
        </Button>
        <Button style={styles.button} onPress={submitHandler}>
          {submitButtonLabel}
        </Button>
      </View>
    </View>
  );
}

export default ExpenseForm;

const styles = StyleSheet.create({
  button: {},
  form: {
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginVertical: 24,
    textAlign: "center",
  },

  rowInput: {
    flex: 1,
  },
});
