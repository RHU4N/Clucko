import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 180 x 222 no Figma (a largura vem da Home)
    card: {
        minHeight: 222,
        padding: 7,
        paddingBottom: 9,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 16,
    },
    photoBox: {
        height: 104,
        borderRadius: 12,
        backgroundColor: colors.colorLightCream,
        alignItems: "center",
        justifyContent: "center",
    },
    photo: {
        width: 118,
        height: 100,
    },
    info: {
        flex: 1,
        paddingHorizontal: 3,
        marginTop: 8,
    },
    title: {
        ...typography.headingProduct,
        color: colors.colorDarkWine,
    },
    description: {
        ...typography.captionRegular,
        color: colors.colorCharcoal,
        marginTop: 4,
    },
    // preço e botão ficam embaixo mesmo com nomes maiores
    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: "auto",
        paddingTop: 8,
    },
    price: {
        ...typography.priceSmall,
        color: colors.colorDeepRose,
    },
    btnAdd: {
        width: 38,
        height: 34,
        borderRadius: 10,
        backgroundColor: colors.colorDeepRose,
        alignItems: "center",
        justifyContent: "center",
    },
});
