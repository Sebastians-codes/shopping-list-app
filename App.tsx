import { useEffect } from "react";
import * as Brightness from "expo-brightness";
import { useKeepAwake } from "expo-keep-awake";
import { RootNavigator } from "./navigation/root_navigator";
import { ShoppingListProvider } from "./state/shopping_list_context";

function App() {
  useKeepAwake();

  useEffect(() => {
    (async () => {
      await Brightness.setBrightnessAsync(1);
      const { status } = await Brightness.requestPermissionsAsync();
      if (status === "granted") {
        await Brightness.setSystemBrightnessAsync(1);
      }
    })();
  }, []);

  return (
    <ShoppingListProvider>
      <RootNavigator />
    </ShoppingListProvider>
  );
}

export { App };
