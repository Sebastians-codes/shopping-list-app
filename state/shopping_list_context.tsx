import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

export type ShoppingListItem = {
  id: string;
  name: string;
  quantity?: string;
  note?: string;
  purchased: boolean;
};

export type ShoppingList = {
  id: string;
  name: string;
  items: ShoppingListItem[];
};

type ShoppingListState = {
  lists: ShoppingList[];
};

type ShoppingListAction =
  | { type: "HYDRATE"; payload: { lists: ShoppingList[] } }
  | { type: "ADD_LIST"; payload: { list: ShoppingList } }
  | { type: "REMOVE_LIST"; payload: { listId: string } }
  | { type: "RENAME_LIST"; payload: { listId: string; name: string } }
  | {
    type: "ADD_ITEM";
    payload: {
      listId: string;
      item: { name: string; quantity?: string; note?: string };
    };
  }
  | { type: "TOGGLE_ITEM"; payload: { listId: string; itemId: string } }
  | { type: "REMOVE_ITEM"; payload: { listId: string; itemId: string } }
  | { type: "CLEAR_PURCHASED"; payload: { listId: string } };

const ShoppingListContext = createContext<{
  lists: ShoppingList[];
  addList: (name: string) => string | null;
  renameList: (listId: string, name: string) => void;
  removeList: (listId: string) => void;
  addItem: (
    listId: string,
    item: { name: string; quantity?: string; note?: string },
  ) => void;
  toggleItem: (listId: string, itemId: string) => void;
  removeItem: (listId: string, itemId: string) => void;
  clearPurchased: (listId: string) => void;
} | null>(null);

const STORAGE_KEY = "shopping-list/lists";

function shoppingListReducer(
  state: ShoppingListState,
  action: ShoppingListAction,
): ShoppingListState {

  switch (action.type) {
    case "HYDRATE": {
      return { lists: action.payload.lists };
    }
    case "ADD_LIST": {
      return { lists: [action.payload.list, ...state.lists] };
    }
    case "REMOVE_LIST": {
      return {
        lists: state.lists.filter((list) => list.id !== action.payload.listId),
      };
    }
    case "RENAME_LIST": {
      const { listId, name } = action.payload;
      return {
        lists: state.lists.map((list) =>
          list.id === listId ? { ...list, name } : list,
        ),
      };
    }
    case "ADD_ITEM": {
      const { listId, item } = action.payload;
      return {
        lists: state.lists.map((list) =>
          list.id === listId
            ? {
              ...list,
              items: [
                {
                  id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
                  name: item.name.trim(),
                  quantity: item.quantity?.trim() || undefined,
                  note: item.note?.trim() || undefined,
                  purchased: false,
                },
                ...list.items,
              ],
            }
            : list,
        ),
      };
    }
    case "TOGGLE_ITEM": {
      const { listId, itemId } = action.payload;
      return {
        lists: state.lists.map((list) =>
          list.id === listId
            ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId
                  ? { ...item, purchased: !item.purchased }
                  : item,
              ),
            }
            : list,
        ),
      };
    }
    case "REMOVE_ITEM": {
      const { listId, itemId } = action.payload;
      return {
        lists: state.lists.map((list) =>
          list.id === listId
            ? {
              ...list,
              items: list.items.filter((item) => item.id !== itemId),
            }
            : list,
        ),
      };
    }
    case "CLEAR_PURCHASED": {
      const { listId } = action.payload;
      return {
        lists: state.lists.map((list) =>
          list.id === listId
            ? {
              ...list,
              items: list.items.filter((item) => !item.purchased),
            }
            : list,
        ),
      };
    }
    default:
      return state;
  }
}

function ShoppingListProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(shoppingListReducer, { lists: [] });
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const hydrate = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) {
          return;
        }

        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && isMounted) {
          dispatch({ type: "HYDRATE", payload: { lists: parsed } });
        }
      } catch (error) {
        console.warn("Failed to load shopping lists", error);
      } finally {
        if (isMounted) {
          setIsHydrated(true);
        }
      }
    };

    hydrate();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const persist = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state.lists));
      } catch (error) {
        console.warn("Failed to persist shopping lists", error);
      }
    };

    persist();
  }, [state.lists, isHydrated]);

  const addList = useCallback(
    (name: string) => {
      if (!isHydrated) {
        return null;
      }

      const trimmed = name.trim();
      if (!trimmed) {
        return null;
      }

      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      dispatch({
        type: "ADD_LIST",
        payload: { list: { id, name: trimmed, items: [] } },
      });

      return id;
    },
    [dispatch, isHydrated],
  );

  const renameList = useCallback(
    (listId: string, name: string) => {
      if (!isHydrated) {
        return;
      }

      const trimmed = name.trim();

      if (!trimmed) {
        return;
      }

      dispatch({ type: "RENAME_LIST", payload: { listId, name: trimmed } });
    },
    [dispatch, isHydrated],
  );

  const removeList = useCallback(
    (listId: string) => {
      if (!isHydrated) {
        return;
      }

      dispatch({ type: "REMOVE_LIST", payload: { listId } });
    },
    [dispatch, isHydrated],
  );

  const addItem = useCallback(
    (
      listId: string,
      item: { name: string; quantity?: string; note?: string },
    ) => {
      if (!isHydrated) {
        return;
      }

      dispatch({ type: "ADD_ITEM", payload: { listId, item } });
    },
    [dispatch, isHydrated],
  );

  const toggleItem = useCallback(
    (listId: string, itemId: string) => {
      if (!isHydrated) {
        return;
      }

      dispatch({ type: "TOGGLE_ITEM", payload: { listId, itemId } });
    },
    [dispatch, isHydrated],
  );

  const removeItem = useCallback(
    (listId: string, itemId: string) => {
      if (!isHydrated) {
        return;
      }

      dispatch({ type: "REMOVE_ITEM", payload: { listId, itemId } });
    },
    [dispatch, isHydrated],
  );

  const clearPurchased = useCallback(
    (listId: string) => {
      if (!isHydrated) {
        return;
      }

      dispatch({ type: "CLEAR_PURCHASED", payload: { listId } });
    },
    [dispatch, isHydrated],
  );

  const { lists } = state;

  const value = useMemo(
    () => ({
      lists,
      addList,
      renameList,
      removeList,
      addItem,
      toggleItem,
      removeItem,
      clearPurchased,
    }),
    [
      lists,
      addList,
      renameList,
      removeList,
      addItem,
      toggleItem,
      removeItem,
      clearPurchased,
    ],
  );

  if (!isHydrated) {
    return null;
  }

  return (
    <ShoppingListContext.Provider value={value}>
      {children}
    </ShoppingListContext.Provider>
  );
}

function useShoppingList() {
  const context = useContext(ShoppingListContext);

  if (!context) {
    throw new Error(
      "useShoppingList must be used within a ShoppingListProvider",
    );
  }

  return context;
}

export { ShoppingListProvider, useShoppingList };
