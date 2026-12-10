import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fontSizes, typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    tag: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        height: 34,
        paddingHorizontal: 11,
        borderRadius: 17,
    },
    text: {
        ...typography.labelS,
        fontSize: fontSizes.size11,
        color: colors.colorDarkWine,
    },
});
