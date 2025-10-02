import { useNavigation } from "@react-navigation/native";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useShoppingList } from "../state/shopping_list_context";
import { type StackNavigationProp } from "../types/navigation";
import { HapticButton } from "../components/haptic_button";

function CreateListScreen() {
  const navigation = useNavigation<StackNavigationProp<"CreateList">>();
  const { addList } = useShoppingList();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");

  const handleSubmit = () => {
    const newListId = addList(name);

    if (!newListId) {
      Alert.alert("Name required", "Please enter a name for the list.");
      return;
    }

    navigation.replace("ShoppingList", { listId: newListId });
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Create a new list</Text>

          <View style={styles.field}>
            <Text style={styles.label}>List name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Weekly groceries"
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>

          <HapticButton
            accessibilityRole="button"
            style={[styles.button, !name.trim() && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={!name.trim()}
          >
            <Text style={styles.buttonText}>Create list</Text>
          </HapticButton>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
    color: "#111827",
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#f9fafb",
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  buttonDisabled: {
    backgroundColor: "#93c5fd",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export { CreateListScreen };
