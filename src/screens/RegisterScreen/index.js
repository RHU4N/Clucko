import { useState } from "react";
import { View, Text, Image, Pressable, ScrollView, KeyboardAvoidingView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./styles";
import { colors } from "../../themes/colors";
import { InputInformation } from "../../components/inputInformation";
import { BtnPrimary } from "../../components/BtnPrimary";
import { BtnBack } from "../../components/BtnBack";
import { Divider } from "../../components/Divider";
import { BackgroundPattern } from "../../components/BackgroundPattern";
import logo from "../../assets/images/Logo.png";

export const RegisterScreen = () => {
    const navigation = useNavigation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    return (
        <View style={styles.container}>
            {/* Fundo decorativo com os ícones do Figma */}
            <BackgroundPattern variant="register" color={colors.colorTerracotta} opacity={0.08} size={0.85} />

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

                    <Text style={styles.title}>Crie sua conta</Text>
                    <Text style={styles.description}>Seu próximo pedido começa aqui.</Text>

                    <View style={styles.form}>
                        <InputInformation
                            label="Nome completo"
                            icon="user"
                            placeholder="Nome e sobrenome"
                            value={name}
                            onChangeText={setName}
                            autoCapitalize="words"
                        />
                        <InputInformation
                            label="E-mail"
                            icon="mail"
                            placeholder="nome@exemplo.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        <InputInformation
                            label="Celular"
                            icon="phone"
                            placeholder="(11) 99999-9999"
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                        />
                        <InputInformation
                            label="Senha"
                            icon="lock"
                            placeholder="Crie uma senha"
                            opcionalhint="Use pelo menos 8 caracteres."
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            secureTextEntry
                        />
                        <InputInformation
                            label="Confirmar senha"
                            icon="lock"
                            placeholder="Confirme sua senha"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            autoCapitalize="none"
                            secureTextEntry
                        />
                    </View>

                    {/* Text dentro de Text para mudar só a cor e o sublinhado */}
                    <Text style={styles.terms}>
                        Ao criar sua conta, você concorda com os{"\n"}
                        <Text style={styles.termsLink}>Termos de Uso</Text> e a{" "}
                        <Text style={styles.termsLink}>Política de Privacidade</Text>.
                    </Text>

                    {/* Tela só visual: não valida nada, apenas abre a Home */}
                    <BtnPrimary title="Criar conta" onPress={() => navigation.navigate("home")} style={styles.btnRegister} />

                    <Divider title="Já tenho conta" style={styles.divider} textStyle={styles.dividerText} />

                    {/* replace: não empilha Cadastro e Login um sobre o outro */}
                    <Pressable onPress={() => navigation.replace("login")} hitSlop={10}>
                        <Text style={styles.login}>Entrar</Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};
