import { View, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import { styles } from "./styles";
import bgSplash from "../../assets/images/backgroundSplash.png";
import logoSplash from "../../assets/images/LogoSplash.png";

export const SplashScreen = ({ onReady }) => {
    return (
        <View style={styles.container} onLayout={onReady}>
            <StatusBar style="light" />
            <Image
                source={bgSplash}
                style={styles.background}
                resizeMode="cover"
            />

            <Image
                source={logoSplash}
                style={styles.logo}
                resizeMode="contain"
            />
        </View>
    );
};