import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorOffWhite,
    },
    keyboard: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        alignItems: "center",
        paddingTop: 17,
        paddingBottom: 16,
    },
    // logo: 180 x 136 no Figma (43% da largura)
    logoBox: {
        width: "43%",
        aspectRatio: 331 / 250,
        marginTop: 12,
    },
    // a imagem preenche a caixa (sem isso ela usa o tamanho original do arquivo)
    logo: {
        width: "100%",
        height: "100%",
    },
    title: {
        ...typography.headingH1,
        color: colors.colorDarkWine,
        textAlign: "center",
        marginTop: 15,
    },
    description: {
        ...typography.bodyM,
        color: colors.colorCharcoal,
        textAlign: "center",
        marginTop: 8,
    },
    form: {
        width: "85%",
        gap: 14,
        marginTop: 22,
    },
    // "Esqueci minha senha" e checkbox, alinhados à esquerda do formulário
    options: {
        width: "85%",
        alignItems: "flex-start",
        marginTop: 11,
    },
    forgot: {
        ...typography.labelM,
        color: colors.colorDeepRose,
    },
    remember: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginTop: 23,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: colors.colorDeepRose,
        backgroundColor: colors.colorWhite,
        alignItems: "center",
        justifyContent: "center",
    },
    checkboxChecked: {
        backgroundColor: colors.colorDeepRose,
    },
    rememberText: {
        ...typography.bodyS,
        color: colors.colorCharcoal,
    },
    btnLogin: {
        height: 60,
        marginTop: 20,
    },
    dividerSocial: {
        marginTop: 15,
    },
    dividerSocialText: {
        ...typography.bodyS,
        width: 122,
    },
    social: {
        width: "100%",
        alignItems: "center",
        gap: 12,
        marginTop: 11,
    },
    dividerRegister: {
        marginTop: 30,
    },
    dividerRegisterText: {
        width: 188,
    },
    register: {
        ...typography.buttonM,
        color: colors.colorDeepRose,
        textAlign: "center",
        marginTop: 16,
    },
});
