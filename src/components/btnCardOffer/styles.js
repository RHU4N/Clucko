import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 84 x 25 no Figma
    button: {
        width: 84,
        height: 25,
        borderRadius: 8,
        backgroundColor: colors.colorLightRose,
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        ...typography.labelS,
        color: colors.colorDeepRose,
    },
});
