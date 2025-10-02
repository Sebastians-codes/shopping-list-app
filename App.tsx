import { RootNavigator } from "./navigation/root_navigator";
import { ShoppingListProvider } from "./state/shopping_list_context";

function App() {
  return (
    <ShoppingListProvider>
      <RootNavigator />
    </ShoppingListProvider>
  )
};

export { App };
