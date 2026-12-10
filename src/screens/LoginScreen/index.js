import { useState } from "react";
import { View, Text, Image, Pressable, ScrollView, KeyboardAvoidingView, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@react-native-vector-icons/feather";
import { styles } from "./styles";
import { colors } from "../../themes/colors";
import { InputInformation } from "../../components/inputInformation";
import { BtnPrimary } from "../../components/BtnPrimary";
import { BtnBack } from "../../components/BtnBack";
import { BtnSocial } from "../../components/BtnSocial";
import { Divider } from "../../components/Divider";
import { BackgroundPattern } from "../../components/BackgroundPattern";
import logo from "../../assets/images/Logo.png";
import iconGoogle from "../../assets/images/iconGoogle.png";
import iconApple from "../../assets/images/iconApple.png";

export const LoginScreen = () => {
    const navigation = useNavigation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);

    // Validações locais (o login real será feito em outra etapa)
    const handleLogin = () => {
        if (!email) {
            Alert.alert("Atenção", "Digite seu e-mail.");
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            Alert.alert("Atenção", "Digite um e-mail válido.");
        } else if (!password) {
            Alert.alert("Atenção", "Digite sua senha.");
        } else {
            Alert.alert("Em breve", "O acesso à conta ainda não está disponível.");
        }
    };

    // Usado nas opções que ainda não foram implementadas
    const handleUnavailable = () => {
        Alert.alert("Em breve", "Essa opção ainda não está disponível.");
    };

    return (
        <View style={styles.container}>
            {/* Fundo decorativo com os ícones do Figma */}
            <BackgroundPattern variant="login" color={colors.colorTerracotta} opacity={0.08} size={0.85} />

            {/* Sobe o conteúdo quando o teclado abre */}
            <KeyboardAvoidingView style={styles.keyboard} behavior="padding">
                <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <BtnBack onPress={() => navigation.goBack()} />

                    <View style={styles.logoBox}>
                        <Image source={logo} style={styles.logo} resizeMode="contain" />
                    </View>

                    <Text style={styles.title}>Bem-vindo de volta!</Text>
                    <Text style={styles.description}>
                        Entre na sua conta e aproveite{"\n"}
                        o melhor do Clucko.
                    </Text>

                    <View style={styles.form}>
                        <InputInformation
                            label="E-mail"
                            icon="mail"
                            placeholder="nome@exemplo.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                        <InputInformation
                            label="Senha"
                            icon="lock"
                            placeholder="Digite sua senha"
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            autoCorrect={false}
                            secureTextEntry
                        />
                    </View>

                    <View style={styles.options}>
                        <Pressable onPress={handleUnavailable} hitSlop={8}>
                            <Text style={styles.forgot}>Esqueci minha senha</Text>
                        </Pressable>

                        {/* Checkbox: tocar na caixa ou no texto muda o mesmo estado */}
                        <Pressable
                            style={styles.remember}
                            onPress={() => setRemember(!remember)}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: remember }}
                            hitSlop={8}
                        >
                            <View style={[styles.checkbox, remember && styles.checkboxChecked]}>
                                {remember && <Feather name="check" size={16} color={colors.colorWhite} />}
                            </View>
                            <Text style={styles.rememberText}>Manter-me conectado</Text>
                        </Pressable>
                    </View>

                    <BtnPrimary title="Entrar" onPress={handleLogin} style={styles.btnLogin} />

                    <Divider
                        title="ou entre com"
                        style={styles.dividerSocial}
                        textStyle={styles.dividerSocialText}
                    />

                    <View style={styles.social}>
                        <BtnSocial title="Continuar com Google" icon={iconGoogle} onPress={handleUnavailable} />
                        <BtnSocial title="Continuar com Apple" icon={iconApple} onPress={handleUnavailable} />
                    </View>

                    <Divider
                        title="Ainda não tem conta?"
                        style={styles.dividerRegister}
                        textStyle={styles.dividerRegisterText}
                    />

                    {/* replace: não empilha Login e Cadastro um sobre o outro */}
                    <Pressable onPress={() => navigation.replace("register")} hitSlop={10}>
                        <Text style={styles.register}>Criar conta</Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};
