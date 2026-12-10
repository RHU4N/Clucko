import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

// Cada estilo tem a versão normal e a "Featured" (os dois cards maiores)
export const styles = StyleSheet.create({
    card: {
        width: 241,
        height: 195,
        borderRadius: 20,
        overflow: "hidden",
    },
    cardFeatured: {
        width: 270,
        height: 218,
        borderRadius: 22,
    },
    circle: {
        position: "absolute",
        left: 119,
        top: 40,
        width: 161,
        height: 161,
        borderRadius: 81,
    },
    circleFeatured: {
        left: 135,
        width: 180,
        height: 180,
        borderRadius: 90,
    },
    image: {
        position: "absolute",
    },
    label: {
        ...typography.labelS,
        color: colors.colorDarkWine,
        marginTop: 16,
        marginLeft: 16,
    },
    labelFeatured: {
        marginTop: 18,
        marginLeft: 18,
    },
    title: {
        ...typography.headingH2,
        fontSize: 22,
        lineHeight: 29,
        color: colors.colorDarkWine,
        width: 124,
        marginTop: 8,
        marginLeft: 16,
    },
    // nomes com mais linhas
    titleCompact: {
        fontSize: 20,
        lineHeight: 24,
        marginTop: 1,
    },
    titleFeatured: {
        fontSize: 24,
        lineHeight: 32,
        width: 140,
        marginTop: 11,
        marginLeft: 18,
    },
    price: {
        ...typography.priceProduct,
        fontSize: 18,
        lineHeight: 25,
        color: colors.colorDarkWine,
        position: "absolute",
        left: 16,
        top: 112,
    },
    priceFeatured: {
        fontSize: 20,
        lineHeight: 28,
        left: 18,
        top: 127,
    },
    button: {
        position: "absolute",
        left: 16,
        top: 147,
        width: 102,
        height: 32,
        borderRadius: 10,
    },
    buttonFeatured: {
        left: 18,
        top: 165,
        width: 114,
        height: 35,
        borderRadius: 11,
    },
    buttonText: {
        fontSize: 11,
        lineHeight: 15,
    },
    buttonTextFeatured: {
        ...typography.labelS,
    },
});
