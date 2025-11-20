import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import Home from "../screens/Home";
import Pessoas from "../screens/Pessoas";
import IncluirPessoas from "../screens/IncluirPessoas";

const Stack = createStackNavigator();

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home}></Stack.Screen>
        <Stack.Screen name="Pessoas" component={Pessoas}></Stack.Screen>
        <Stack.Screen
          name="IncluirPessoas"
          component={IncluirPessoas}
        ></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
