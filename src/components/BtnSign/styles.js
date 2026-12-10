import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    btnSign: {
        backgroundColor: colors.colorLightCream,
        borderWidth: 2,
        borderColor: colors.colorDeepRose,
        width: "85%",
        height: 75,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
    },
    txtBtnSign: {
        ...typography.buttonXL,
        color: colors.colorDeepRose,
        textAlign: "center",
    },
});
