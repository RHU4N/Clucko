import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorOffWhite,
    },
    // conteúdo centralizado; só rola quando não cabe na tela
    content: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 32, // no Figma sobra um pouco mais de espaço acima do que abaixo
        paddingBottom: 16,
    },
    // logo completa: 331 x 250 no Figma (79% da largura), mantendo a proporção
    logoBox: {
        width: "79%",
        aspectRatio: 331 / 250,
    },
    // a imagem preenche a caixa (sem isso ela usa o tamanho original do arquivo)
    logo: {
        width: "100%",
        height: "100%",
    },
    welcome: {
        width: "85%",
        alignItems: "center",
        gap: 16,
        marginTop: 52,
    },
    title: {
        ...typography.headingH1,
        color: colors.colorDarkWine,
        textAlign: "center",
    },
    description: {
        ...typography.bodyL,
        color: colors.colorCharcoal,
        textAlign: "center",
    },
    actions: {
        width: "100%",
        alignItems: "center",
        gap: 16,
        marginTop: 58,
    },
    footer: {
        ...typography.bodyM,
        color: colors.colorDarkWine,
        textAlign: "center",
        marginTop: 32,
    },
});
