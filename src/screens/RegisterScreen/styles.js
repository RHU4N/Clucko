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
        paddingBottom: 31,
    },
    // logo menor que a da LoginRegisterScreen: 165 x 125 (39% da largura)
    logoBox: {
        width: "39%",
        aspectRatio: 331 / 250,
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
        marginTop: 11,
    },
    description: {
        ...typography.bodyM,
        color: colors.colorCharcoal,
        textAlign: "center",
        marginTop: 5,
    },
    // formulário com a mesma largura dos botões (85%)
    form: {
        width: "85%",
        gap: 7,
        marginTop: 16,
    },
    terms: {
        ...typography.inputHelper,
        color: colors.colorCharcoal,
        textAlign: "center",
        width: "85%",
        marginTop: 17,
    },
    termsLink: {
        color: colors.colorDeepRose,
        textDecorationLine: "underline",
    },
    btnRegister: {
        height: 66,
        marginTop: 16,
    },
    divider: {
        marginTop: 21,
    },
    dividerText: {
        width: 140,
    },
    login: {
        ...typography.buttonM,
        color: colors.colorDeepRose,
        textAlign: "center",
        marginTop: 14,
    },
});
