import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/home_screen";
import { CreateListScreen } from "../screens/create_list_screen";
import { ShoppingListTabs } from "./shopping_list_tabs";
import { AddListItemScreen } from "../screens/add_list_item_screen";
import { type RootStackParamList } from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false, title: "Shopping Lists" }}
        />
        <Stack.Screen
          name="ShoppingList"
          component={ShoppingListTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddListItem"
          component={AddListItemScreen}
          options={{
            headerShown: false,
            presentation: "modal",
            title: "Add Item",
          }}
        />
        <Stack.Screen
          name="CreateList"
          component={CreateListScreen}
          options={{
            headerShown: false,
            presentation: "modal",
            title: "New List",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export { RootNavigator };
