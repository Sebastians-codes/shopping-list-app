type ShoppingListItem = {
  id: string;
  name: string;
  quantity?: string;
  note?: string;
  purchased: boolean;
};

type ShoppingList = {
  id: string;
  name: string;
  items: ShoppingListItem[];
};

export { type ShoppingListItem, type ShoppingList };
