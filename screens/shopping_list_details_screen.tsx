import { useNavigation } from "@react-navigation/native";
import { useMemo } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useShoppingList } from "../state/shopping_list_context";
import {
  type ScreenProps,
  type StackNavigationProp,
} from "../types/navigation";
import { HapticButton } from "../components/haptic_button";

function ShoppingListDetailsScreen({ route }: ScreenProps<"Details">) {
  const navigation = useNavigation<StackNavigationProp<"ShoppingList">>();
  const { listId } = route.params;
  const { lists, clearPurchased } = useShoppingList();
  const insets = useSafeAreaInsets();

  const list = lists.find((candidate) => candidate.id === listId);

  const { totalItems, purchasedItems, remainingItems } = useMemo(() => {
    if (!list) {
      return { totalItems: 0, purchasedItems: 0, remainingItems: 0 };
    }

    const total = list.items.length;
    const purchased = list.items.filter((item) => item.purchased).length;

    return {
      totalItems: total,
      purchasedItems: purchased,
      remainingItems: total - purchased,
    };
  }, [list]);

  const handleClearPurchased = () => {
    if (!list) {
      return;
    }

    if (purchasedItems === 0) {
      Alert.alert("Nothing to clear", "Mark some items as purchased first.");
      return;
    }

    Alert.alert(
      "Clear purchased items",
      "This will remove all purchased items from the list.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: () => clearPurchased(listId),
        },
      ],
    );
  };

  if (!list) {
    return (
      <View
        style={[
          styles.missingContainer,
          {
            paddingTop: insets.top,
            paddingBottom: Math.max(insets.bottom, 24),
          },
        ]}
      >
        <Text style={styles.missingTitle}>List not found</Text>
        <Text style={styles.missingSubtitle}>
          The list you were viewing was removed. Go back to choose another list.
        </Text>
        <HapticButton
          accessibilityRole="button"
          style={styles.clearButton}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.clearButtonText}>Back to lists</Text>
        </HapticButton>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 24) },
      ]}
    >
      <View style={styles.content}>
        <Text style={styles.title}>List overview</Text>
        <Text style={styles.subtitle}>Quick stats for "{list.name}".</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.metricLabel}>Total items</Text>
            <Text style={styles.metricValue}>{totalItems}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.metricLabel}>Purchased</Text>
            <Text style={styles.metricValue}>{purchasedItems}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.metricLabel}>Remaining</Text>
            <Text style={styles.metricValue}>{remainingItems}</Text>
          </View>
        </View>

        <HapticButton
          accessibilityRole="button"
          style={[
            styles.clearButton,
            purchasedItems === 0 && styles.clearButtonDisabled,
          ]}
          onPress={handleClearPurchased}
          disabled={purchasedItems === 0}
        >
          <Text
            style={[
              styles.clearButtonText,
              purchasedItems === 0 && styles.clearButtonTextDisabled,
            ]}
          >
            Clear Purchased Items
          </Text>
        </HapticButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fb",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 15,
    color: "#4b5563",
    marginTop: 6,
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  metricLabel: {
    fontSize: 16,
    color: "#374151",
  },
  metricValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  clearButton: {
    marginTop: 32,
    backgroundColor: "#ef4444",
    paddingVertical: 16,
    alignItems: "center",
    borderRadius: 12,
  },
  clearButtonDisabled: {
    backgroundColor: "#fca5a5",
  },
  clearButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  clearButtonTextDisabled: {
    color: "#fee2e2",
  },
  missingContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#f8f9fb",
  },
  missingTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  missingSubtitle: {
    fontSize: 15,
    color: "#4b5563",
    marginBottom: 24,
  },
});

export { ShoppingListDetailsScreen };
