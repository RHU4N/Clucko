import { useState } from "react";
import { View, Text, Image, Pressable, ScrollView, KeyboardAvoidingView, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./styles";
import { colors } from "../../themes/colors";
import { InputInformation } from "../../components/inputInformation";
import { BtnPrimary } from "../../components/BtnPrimary";
import { BackgroundPattern } from "../../components/BackgroundPattern";
import logo from "../../assets/images/Logo.png";
import back from "../../assets/images/Back.png";

export const RegisterScreen = () => {
    const navigation = useNavigation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Validações locais (o cadastro real será feito em outra etapa)
    const handleRegister = () => {
        const phoneNumbers = phone.replace(/\D/g, ""); // só os números do celular

        if (!name || !email || !phone || !password || !confirmPassword) {
            Alert.alert("Atenção", "Preencha todos os campos.");
        } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            Alert.alert("Atenção", "Digite um e-mail válido.");
        } else if (phoneNumbers.length < 10 || phoneNumbers.length > 11) {
            Alert.alert("Atenção", "Digite um celular válido com DDD.");
        } else if (password.length < 8) {
            Alert.alert("Atenção", "A senha precisa ter pelo menos 8 caracteres.");
        } else if (password !== confirmPassword) {
            Alert.alert("Atenção", "As senhas não são iguais.");
        } else {
            Alert.alert("Tudo certo", "Os dados estão válidos. O cadastro ainda será conectado ao servidor.");
        }
    };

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
                    <Pressable style={styles.btnBack} onPress={() => navigation.goBack()} hitSlop={12}>
                        <Image source={back} style={styles.imgBack} resizeMode="contain" />
                    </Pressable>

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

                    <BtnPrimary title="Criar conta" onPress={handleRegister} style={styles.btnRegister} />

                    <View style={styles.divider}>
                        <View style={styles.line} />
                        <Text style={styles.dividerText}>Já tenho conta</Text>
                        <View style={styles.line} />
                    </View>

                    {/* onPress será ligado à LoginScreen quando ela existir */}
                    <Pressable hitSlop={10}>
                        <Text style={styles.login}>Entrar</Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};
