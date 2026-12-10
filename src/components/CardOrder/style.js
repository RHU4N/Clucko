import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 372 x 119 no Figma (cresce quando há personalizações)
    card: {
        flexDirection: "row",
        gap: 12,
        minHeight: 119,
        padding: 11, // 11 + 1 da borda = 12
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 16,
    },
    photoBox: {
        width: 96,
        height: 95,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    photoBoxSmall: {
        width: 84,
        height: 84,
    },
    photo: {
        width: 90,
        height: 89,
    },
    photoSmall: {
        width: 78,
        height: 78,
    },
    info: {
        flex: 1,
    },
    title: {
        ...typography.headingProduct,
        color: colors.colorDarkWine,
    },
    description: {
        ...typography.bodyS,
        color: colors.colorGray,
    },
    choices: {
        ...typography.captionRegular,
        color: colors.colorGray,
    },
    // preço e quantidade sempre embaixo
    footer: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: "auto",
        paddingTop: 4,
    },
    price: {
        ...typography.priceSmall,
        color: colors.colorDeepRose,
    },
});
