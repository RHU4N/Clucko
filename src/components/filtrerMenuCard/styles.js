import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 114 x 34 no Figma
    filter: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        width: 114,
        height: 34,
        paddingLeft: 8,
        borderRadius: 17,
        backgroundColor: colors.colorLightCream,
    },
    filterSelected: {
        backgroundColor: colors.colorDeepRose,
    },
    image: {
        width: 24,
        height: 24,
    },
    title: {
        ...typography.labelM,
        color: colors.colorDarkWine,
    },
    titleSelected: {
        color: colors.colorWhite,
    },
});
