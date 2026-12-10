import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    btnPrimary: {
        backgroundColor: colors.colorDeepRose,
        width: "85%",
        height: 75,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
    },
    btnDisabled: {
        opacity: 0.5,
    },
    txtBtnPrimary: {
        ...typography.buttonXL,
        color: colors.colorWhite,
        textAlign: "center",
    },
});
