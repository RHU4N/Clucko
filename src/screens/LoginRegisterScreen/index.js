import { View, Image, Text, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./styles";
import { colors } from "../../themes/colors";
import { BtnPrimary } from "../../components/BtnPrimary";
import { BtnSign } from "../../components/BtnSign";
import { BackgroundPattern } from "../../components/BackgroundPattern";
import logo from "../../assets/images/Logo.png";

export const LoginRegisterScreen = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            {/* Fundo decorativo com os ícones do Figma */}
            <BackgroundPattern
                variant="loginRegister"
                color={colors.colorTerracotta}
                opacity={0.08}
                size={0.85}
            />

            {/* ScrollView: em telas pequenas dá para rolar até o texto inferior */}
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.logoBox}>
                    <Image source={logo} style={styles.logo} resizeMode="contain" />
                </View>

                <View style={styles.welcome}>
                    <Text style={styles.title}>Bateu aquela fome?</Text>
                    <Text style={styles.description}>
                        Seu frango favorito está aqui.{"\n"}
                        Escolha seu pedido e aproveite{"\n"}
                        o sabor crocante do Clucko.
                    </Text>
                </View>

                {/* onPress do Entrar será ligado à LoginScreen quando ela existir */}
                <View style={styles.actions}>
                    <BtnPrimary title="Entrar" />
                    <BtnSign title="Criar conta" onPress={() => navigation.navigate("register")} />
                </View>

                <Text style={styles.footer}>Seu próximo pedido começa aqui.</Text>
            </ScrollView>
        </View>
    );
};
