import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

type RootStackParamList = {
  Home: undefined;
  ShoppingList: { listId: string };
  AddListItem: { listId: string };
  Details: { listId: string };
  CreateList: undefined;
};

type StackNavigationProp<
  T extends keyof RootStackParamList = keyof RootStackParamList,
> = NativeStackNavigationProp<RootStackParamList, T>;

type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export { type RootStackParamList, type StackNavigationProp, type ScreenProps };
