import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fontSizes, fontWeights, lineHeights, typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 108 x 132 no Figma
    wrapper: {
        width: 108,
        height: 132,
    },
    card: {
        flex: 1,
        alignItems: "center",
        paddingTop: 7, // 7 + 1 da borda = 8
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 14,
    },
    cardSelected: {
        borderColor: colors.colorDeepRose,
    },
    photoBox: {
        width: 92,
        height: 68,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        ...typography.labelM,
        color: colors.colorDarkWine,
        marginTop: 2,
    },
    include: {
        ...typography.labelS,
        color: colors.colorDeepRose,
    },
    check: {
        position: "absolute",
        top: 4,
        right: 4,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: colors.colorDeepRose,
        alignItems: "center",
        justifyContent: "center",
    },
    // área de toque maior que o botão desenhado
    sodaArea: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 19,
        alignItems: "center",
        justifyContent: "flex-start",
    },
    sodaButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        width: 82,
        height: 16,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: colors.colorDeepRose,
    },
    sodaText: {
        ...typography.captionRegular,
        fontWeight: fontWeights.bold,
        fontSize: fontSizes.size9,
        lineHeight: lineHeights.height12,
        color: colors.colorDarkWine,
    },
});
