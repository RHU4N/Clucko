import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 350 x 88 no Figma (a largura vem da Home)
    card: {
        flexDirection: "row",
        gap: 12,
        minHeight: 88,
        padding: 7,
        paddingRight: 11,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 16,
    },
    photoBox: {
        width: 76,
        height: 72,
        borderRadius: 12,
        backgroundColor: colors.colorLightCream,
        alignItems: "center",
        justifyContent: "center",
    },
    photo: {
        width: 74,
        height: 72,
    },
    info: {
        flex: 1,
        paddingTop: 2,
    },
    title: {
        ...typography.headingProduct,
        color: colors.colorDarkWine,
    },
    description: {
        ...typography.captionRegular,
        color: colors.colorGray,
    },
    // preço e botão sempre embaixo
    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: "auto",
        paddingTop: 5,
    },
    price: {
        ...typography.priceSmall,
        color: colors.colorDeepRose,
    },
});
