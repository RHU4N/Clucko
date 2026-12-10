import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 148 x 44 no Figma
    container: {
        flexDirection: "row",
        alignItems: "center",
    },
    btnMinus: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.colorLightRose,
        alignItems: "center",
        justifyContent: "center",
    },
    btnPlus: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.colorDeepRose,
        alignItems: "center",
        justifyContent: "center",
    },
    quantity: {
        ...typography.priceProduct,
        flex: 1,
        textAlign: "center",
        color: colors.colorDarkWine,
    },
    // 124 x 32 no carrinho
    containerCompact: {
        width: 124,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.colorLightCream,
    },
    containerNarrow: {
        width: 108,
    },
    btnCompact: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    quantityCompact: {
        ...typography.labelM,
        fontStyle: "normal",
    },
});
