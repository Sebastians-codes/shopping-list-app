import { useNavigation } from "@react-navigation/native";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HapticButton } from "../components/haptic_button";
import { useShoppingList } from "../state/shopping_list_context";
import { type StackNavigationProp } from "../types/navigation";

function HomeScreen() {
  const navigation = useNavigation<StackNavigationProp<"Home">>();
  const insets = useSafeAreaInsets();
  const { lists, removeList } = useShoppingList();

  const handleOpenList = (listId: string) => {
    navigation.navigate("ShoppingList", { listId });
  };

  const handleRemove = (listId: string, name: string) => {
    Alert.alert(
      "Delete list",
      `Remove "${name}" and all of its items? This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => removeList(listId),
        },
      ],
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: Math.max(insets.bottom, 24),
        },
      ]}
    >
      <Text style={styles.title}>Shopping lists</Text>
      <Text style={styles.subtitle}>
        Keep separate lists for groceries, supplies, and anything else you need.
      </Text>

      <FlatList
        data={lists}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const totalItems = item.items.length;
          const remainingItems = item.items.filter(
            (listItem) => !listItem.purchased,
          ).length;

          return (
            <HapticButton
              style={styles.listCard}
              onPress={() => handleOpenList(item.id)}
              onLongPress={() => handleRemove(item.id, item.name)}
            >
              <View style={styles.listCardHeader}>
                <Text style={styles.listName}>{item.name}</Text>
                <Text style={styles.listCount}>{totalItems}</Text>
              </View>
              <Text style={styles.listMeta}>
                {totalItems === 0
                  ? "No items yet"
                  : `${remainingItems} of ${totalItems} remaining`}
              </Text>
            </HapticButton>
          );
        }}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No lists yet</Text>
            <Text style={styles.emptySubtitle}>
              Create your first shopping list to start tracking items.
            </Text>
          </View>
        )}
        contentContainerStyle={
          lists.length === 0 ? styles.emptyContent : styles.listContent
        }
      />

      <HapticButton
        accessibilityRole="button"
        style={styles.addButton}
        onPress={() => navigation.navigate("CreateList")}
      >
        <Text style={styles.addButtonText}>Create new list</Text>
      </HapticButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f8f9fb",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    marginTop: 12,
  },
  subtitle: {
    fontSize: 15,
    color: "#4b5563",
    marginTop: 8,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  listCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  listCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  listName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  listCount: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563eb",
  },
  listMeta: {
    fontSize: 14,
    color: "#6b7280",
  },
  emptyState: {
    alignItems: "center",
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
    textAlign: "center",
  },
  addButton: {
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
});

export { HomeScreen };
