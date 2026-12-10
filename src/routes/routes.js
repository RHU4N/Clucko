import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { SplashScreen } from "../screens/SplashScreen";
import { LoginRegisterScreen } from "../screens/LoginRegisterScreen";
import { RegisterScreen } from "../screens/RegisterScreen";
import { LoginScreen } from "../screens/LoginScreen";
import { HomeScreen } from "../screens/HomeScreen";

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
                <Stack.Screen
                    name="register"
                    component={RegisterScreen}
                />
                <Stack.Screen
                    name="login"
                    component={LoginScreen}
                />
                <Stack.Screen
                    name="home"
                    component={HomeScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
