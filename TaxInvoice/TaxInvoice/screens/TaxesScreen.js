import { useEffect, useState } from "react";



import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  deleteTax,
  fetchTaxes,
  storeTax,
  updateTax,
  postTax,
  getTaxes,
  putTax,
  deleteApiTax,
} from "../util/httpTaxScreen";

function TaxesScreen() {
  const [taxName, setTaxName] = useState("");
  const [percentage, setPercentage] = useState("");
  const [taxes, setTaxes] = useState([]);
  const [editingTaxId, setEditingTaxId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [apiType, setApiType] = useState("axios");
  useEffect(() => {
    let isMounted = true;

    async function loadTaxes() {
      try {
        const loadedTaxes =
          apiType === "axios" ? await getTaxes() : await fetchTaxes();

        if (isMounted) {
          setTaxes(loadedTaxes);
        }
      } catch (error) {
        if (isMounted) {
          Alert.alert("Error", error.message || "Could not load taxes.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadTaxes();

    return () => {
      isMounted = false;
    };
  }, []);

  function clearForm() {
    setTaxName("");
    setPercentage("");
    setEditingTaxId(null);
  }

  async function addTaxHandler() {
    const trimmedName = taxName.trim();
    const numericPercentage = Number(percentage);

    if (
      trimmedName === "" ||
      percentage.trim() === "" ||
      !Number.isFinite(numericPercentage) ||
      numericPercentage < 0 ||
      numericPercentage > 100
    ) {
      Alert.alert(
        "Invalid input",
        "Enter a tax name and a percentage from 0 to 100.",
      );
      return;
    }

    const taxData = {
      name: trimmedName,
      percentage: numericPercentage,
    };

    setIsSaving(true);

    try {
      if (editingTaxId !== null) {
        if (apiType === "axios") {
          await putTax(editingTaxId, taxData);
        } else {
          await updateTax(editingTaxId, taxData);
        }

        setTaxes((currentTaxes) =>
          currentTaxes.map((tax) =>
            tax.id === editingTaxId ? { ...tax, ...taxData } : tax,
          ),
        );

        Alert.alert("Success", "Tax updated.");
      } else {
        let savedTax;
        if (apiType === "axios") {
          savedTax = await postTax(taxData);
        } else {
          const id = await storeTax(taxData);
          savedTax = { id, ...taxData };
        }

        setTaxes((currentTaxes) => [...currentTaxes, savedTax]);

        Alert.alert("Success", "Tax added.");
      }

      clearForm();
    } catch (error) {
      Alert.alert("Error", error.message || "Could not save the tax.");
    } finally {
      setIsSaving(false);
    }
  }

  function editTaxHandler(tax) {
    setTaxName(tax.name);
    setPercentage(String(tax.percentage));
    setEditingTaxId(tax.id);
  }

  function confirmDeleteTax(taxId) {
    Alert.alert("Delete tax", "Are you sure you want to delete this tax?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            if (apiType === "axios") {
              await deleteApiTax(taxId);
            } else {
              await deleteTax(taxId);
            }
            setTaxes((currentTaxes) =>
              currentTaxes.filter((tax) => tax.id !== taxId),
            );

            if (editingTaxId === taxId) {
              clearForm();
            }
          } catch (error) {
            Alert.alert("Error", error.message || "Could not delete the tax.");
          }
        },
      },
    ]);
  }

  function renderTaxItem({ item }) {
    return (
      <View style={styles.taxItem}>
        <View style={styles.taxDetails}>
          <Text style={styles.taxName}>{item.name}</Text>
          <Text style={styles.taxPercentage}>{item.percentage}%</Text>
        </View>

        <View style={styles.actions}>
          <Button
            title="Edit"
            onPress={() => editTaxHandler(item)}
            disabled={isSaving}
          />
          <Button
            title="Delete"
            color="red"
            onPress={() => confirmDeleteTax(item.id)}
            disabled={isSaving}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Manage Taxes</Text>

      <View style={{ flexDirection: "row", gap: 10, marginBottom: 20 }}>
        <Button
          title="Axios API"
          color={apiType === "axios" ? "green" : "gray"}
          onPress={() => setApiType("axios")}
        />

        <Button
          title="Fetch API"
          color={apiType === "fetch" ? "green" : "gray"}
          onPress={() => setApiType("fetch")}
        />
      </View>

      <TextInput
        placeholder="Enter tax name"
        value={taxName}
        onChangeText={setTaxName}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter percentage"
        value={percentage}
        onChangeText={setPercentage}
        keyboardType="decimal-pad"
        style={styles.input}
      />

      <Button
        title={
          isSaving
            ? "Saving..."
            : editingTaxId !== null
              ? "Update Tax"
              : "Add Tax"
        }
        onPress={addTaxHandler}
        disabled={isSaving}
      />

      {editingTaxId !== null && (
        <View style={styles.cancelButton}>
          <Button
            title="Cancel Editing"
            color="gray"
            onPress={clearForm}
            disabled={isSaving}
          />
        </View>
      )}

      <Text style={styles.listHeading}>Existing Taxes ({taxes.length})</Text>

      {isLoading ? (
        <Text style={styles.emptyText}>Loading taxes...</Text>
      ) : (
        <FlatList
          data={taxes}
          keyExtractor={(item) => item.id}
          renderItem={renderTaxItem}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No taxes added yet.</Text>
          }
        />
      )}
    </View>
  );
}

export default TaxesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#ffffff",
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
  },
  listHeading: {
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
  },
  taxItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    marginTop: 10,
    backgroundColor: "#eeeeee",
    borderRadius: 8,
  },
  taxDetails: {
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  taxName: {
    fontSize: 17,
    fontWeight: "bold",
  },
  taxPercentage: {
    fontSize: 15,
    color: "gray",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    color: "gray",
  },
  cancelButton: {
    marginTop: 10,
  },
});
