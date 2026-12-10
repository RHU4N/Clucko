import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { SplashScreen } from "../screens/SplashScreen";
import { LoginRegisterScreen } from "../screens/LoginRegisterScreen";

const Stack = createNativeStackNavigator();

export default function AppRoutes() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="splash" screenOptions={{ headerShown: false }}>
                <Stack.Screen
                    name="splash"
                    component={SplashScreen}
                />
                <Stack.Screen
                    name="loginRegister"
                    component={LoginRegisterScreen}
                    options={{ animation: "fade" }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
