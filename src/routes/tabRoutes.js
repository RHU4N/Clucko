import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { CustomBottomTab } from "../components/CustomBottomTab";
import { HomeScreen } from "../screens/HomeScreen";
import { ProductDetailsScreen } from "../screens/ProductDetailsScreen";
import { CartScreen } from "../screens/CartScreen";
import { MapsScreen } from "../screens/MapsScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// a ProductDetails faz parte da aba Início
const HomeStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
            name="home"
            component={HomeScreen}
        />
        <Stack.Screen
            name="details"
            component={ProductDetailsScreen}
        />
    </Stack.Navigator>
);

// Favoritos e Perfil só existem na barra (ainda não têm tela)
export const TabRoutes = () => (
    <Tab.Navigator
        tabBar={(props) => <CustomBottomTab {...props} />}
        screenOptions={{ headerShown: false }}
    >
        <Tab.Screen
            name="homeTab"
            component={HomeStack}
        />
        <Tab.Screen
            name="cart"
            component={CartScreen}
        />
        <Tab.Screen
            name="maps"
            component={MapsScreen}
        />
    </Tab.Navigator>
);
