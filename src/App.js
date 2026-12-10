import { useCallback, useRef, useState } from "react";
import * as NativeSplashScreen from "expo-splash-screen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { SplashScreen } from "./screens/SplashScreen";

NativeSplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  // Troque para false após carregar fontes/recursos ou via timer quando <AppRoutes /> estiver pronto
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const didHideNativeSplash = useRef(false);

  const handleSplashReady = useCallback(() => {
    if (didHideNativeSplash.current) return;
    didHideNativeSplash.current = true;
    NativeSplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      {isSplashVisible ? (
        <SplashScreen onReady={handleSplashReady} />
      ) : (
        <SafeAreaView style={{ flex: 1 }}>
          
        </SafeAreaView>
      )}
    </SafeAreaProvider>
  );
}
