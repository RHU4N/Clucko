import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    divider: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        width: "85%",
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: colors.colorLightGray,
    },
    dividerText: {
        ...typography.labelM,
        color: colors.colorDarkWine,
        textAlign: "center",
    },
});
