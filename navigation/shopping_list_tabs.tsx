import Feather from "@expo/vector-icons/Feather";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { type RootStackParamList, type ScreenProps } from "../types/navigation";
import { ShoppingListScreen } from "../screens/shopping_list_screen";
import { ShoppingListDetailsScreen } from "../screens/shopping_list_details_screen";

const Tab = createBottomTabNavigator<RootStackParamList>();

function ShoppingListTabs({ route }: ScreenProps<"ShoppingList">) {
  const { listId } = route.params;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        options={{
          title: "List",
          tabBarIcon: ({ color, size }) => (
            <Feather name="list" size={size} color={color} />
          ),
        }}
        name="ShoppingList"
        component={ShoppingListScreen}
        initialParams={{ listId }}
      />
      <Tab.Screen
        options={{
          title: "Overview",
          tabBarIcon: ({ color, size }) => (
            <Feather name="bar-chart-2" size={size} color={color} />
          ),
        }}
        name="Details"
        component={ShoppingListDetailsScreen}
        initialParams={{ listId }}
      />
    </Tab.Navigator>
  );
}

export { ShoppingListTabs };
