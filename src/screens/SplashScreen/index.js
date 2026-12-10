import { useEffect } from "react";
import { View, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import * as NativeSplashScreen from "expo-splash-screen";
import { styles } from "./styles";
import { colors } from "../../themes/colors";
import { BackgroundPattern } from "../../components/BackgroundPattern";
import logoSplash from "../../assets/images/LogoSplash.png";

export const SplashScreen = () => {
    const navigation = useNavigation();

    // Depois de 2 segundos vai para a LoginRegisterScreen.
    // replace remove o splash da pilha, então o botão voltar não retorna para ele.
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace("loginRegister");
        }, 5000);

        return () => clearTimeout(timer);
    }, [navigation]);

    // Esconde o splash nativo do Expo assim que esta tela é desenhada
    const handleLayout = () => {
        NativeSplashScreen.hideAsync().catch(() => {});
    };

    return (
        <View style={styles.container} onLayout={handleLayout}>
            {/* Fundo decorativo com os ícones do Figma */}
            <BackgroundPattern variant="splash" color={colors.colorBlack} opacity={0.2} />

            <Image
                source={logoSplash}
                style={styles.logo}
                resizeMode="contain"
            />
        </View>
    );
};
