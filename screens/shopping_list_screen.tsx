import Feather from "@expo/vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useShoppingList } from "../state/shopping_list_context";
import { HapticButton } from "../components/haptic_button";
import {
  type ScreenProps,
  type StackNavigationProp,
} from "../types/navigation";

const SQUARE_ICON = <Feather name="square" size={24} color="black" />;
const CHECKED_SQUARE_ICON = (
  <Feather name="check-square" size={24} color="black" />
);

function ShoppingListScreen({ route }: ScreenProps<"ShoppingList">) {
  const navigation = useNavigation<StackNavigationProp<"ShoppingList">>();
  const insets = useSafeAreaInsets();
  const { listId } = route.params;
  const { lists, toggleItem, removeItem: removeListItem } = useShoppingList();

  const list = lists.find((candidate) => candidate.id === listId);

  const remainingCount = list
    ? list.items.filter((item) => !item.purchased).length
    : 0;

  const handleRemove = (itemId: string) => {
    Alert.alert("Remove item", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => removeListItem(listId, itemId),
      },
    ]);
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
          The selected list was removed. Go back and pick another list.
        </Text>
        <HapticButton
          accessibilityRole="button"
          style={styles.addButton}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.addButtonText}>Back to lists</Text>
        </HapticButton>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 20) },
      ]}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{list.name}</Text>
        <Text style={styles.headerSubtitle}>
          {remainingCount} {remainingCount === 1 ? "item" : "items"} remaining
        </Text>
      </View>

      <FlatList
        data={list.items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HapticButton
            style={[styles.item, item.purchased && styles.itemPurchased]}
            onPress={() => toggleItem(listId, item.id)}
            onLongPress={() => handleRemove(item.id)}
          >
            <View style={styles.itemTextContainer}>
              <Text
                style={[
                  styles.itemName,
                  item.purchased && styles.itemNamePurchased,
                ]}
              >
                {item.name}
              </Text>
              {item.quantity ? (
                <Text style={styles.itemMeta}>Quantity: {item.quantity}</Text>
              ) : null}
              {item.note ? (
                <Text style={styles.itemMeta}>{item.note}</Text>
              ) : null}
            </View>
            <Text style={styles.itemStatus}>
              {item.purchased ? CHECKED_SQUARE_ICON : SQUARE_ICON}
            </Text>
          </HapticButton>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No items yet</Text>
            <Text style={styles.emptySubtitle}>
              Add something to this list to start tracking it.
            </Text>
          </View>
        )}
        contentContainerStyle={
          list.items.length === 0 ? styles.emptyListContent : undefined
        }
      />

      <HapticButton
        accessibilityRole="button"
        style={styles.addButton}
        onPress={() => navigation.navigate("AddListItem", { listId })}
      >
        <Text style={styles.addButtonText}>Add Item</Text>
      </HapticButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  itemPurchased: {
    backgroundColor: "#f3f4f6",
  },
  itemTextContainer: {
    flex: 1,
    marginRight: 16,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  itemNamePurchased: {
    color: "#6b7280",
    textDecorationLine: "line-through",
  },
  itemMeta: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 2,
  },
  itemStatus: {
    fontSize: 16,
    color: "#2563eb",
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#6b7280",
  },
  emptyListContent: {
    flexGrow: 1,
  },
  addButton: {
    marginHorizontal: 20,
    marginTop: 12,
    backgroundColor: "#2563eb",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  missingContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#ffffff",
  },
  missingTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  missingSubtitle: {
    fontSize: 15,
    color: "#6b7280",
    marginBottom: 24,
  },
});

export { ShoppingListScreen };
