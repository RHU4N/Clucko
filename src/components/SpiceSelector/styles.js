import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fontWeights, typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    title: {
        ...typography.headingH3,
        fontWeight: fontWeights.bold,
        color: colors.colorDarkWine,
    },
    // 208 x 66 no Figma (a largura vem da tela)
    slider: {
        flexDirection: "row",
        height: 66,
        marginTop: 6,
        borderRadius: 12,
        backgroundColor: colors.colorLightCream,
    },
    track: {
        position: "absolute",
        left: 12,
        right: 12,
        top: 16,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.colorLightGray,
    },
    progress: {
        position: "absolute",
        left: 12,
        top: 16,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.colorBurntOrange,
    },
    option: {
        flex: 1,
        alignItems: "center",
        justifyContent: "flex-end",
        paddingBottom: 11,
    },
    thumb: {
        position: "absolute",
        top: 10,
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: colors.colorDeepRose,
    },
    label: {
        ...typography.captionRegular,
        color: colors.colorCharcoal,
    },
    labelSelected: {
        fontWeight: fontWeights.medium,
        color: colors.colorDeepRose,
    },
});
