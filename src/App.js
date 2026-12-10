import * as NativeSplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AppRoutes from "./routes/routes";
import { colors } from "./themes/colors";
import { CartProvider } from "./context/CartContext";

// Mantém o splash nativo visível até as fontes carregarem
NativeSplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  // Fontes carregadas uma única vez para o app inteiro
  // (os nomes são os mesmos de src/themes/fonts.js)
  const [fontsLoaded, fontError] = useFonts({
    Fraunces: require("./assets/fonts/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf"),
    Inter: require("./assets/fonts/Inter-VariableFont_opsz,wght.ttf"),
    "Azeret Mono": require("./assets/fonts/AzeretMono-VariableFont_wght.ttf"),
    "Azeret Mono Italic": require("./assets/fonts/AzeretMono-Italic-VariableFont_wght.ttf"),
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      {/* Safe Area única para todas as telas */}
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.colorOffWhite }}>
        <StatusBar style="dark" />
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
