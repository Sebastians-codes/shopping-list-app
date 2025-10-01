import { useNavigation } from "@react-navigation/native";
import { View, Text } from "react-native";
import { StackNavigationProp } from "../types/navigation";

function HomeScreen() {
  const navigation = useNavigation<StackNavigationProp<"Home">>();

  return (
    <View>
      <Text>Home Screen</Text>
    </View>
  );
};

export { HomeScreen };
