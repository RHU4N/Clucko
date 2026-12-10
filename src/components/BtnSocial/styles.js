import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    btnSocial: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        width: "85%",
        height: 48,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorGray,
        borderRadius: 12,
    },
    icon: {
        width: 22,
        height: 22,
    },
    txtBtnSocial: {
        ...typography.buttonM,
        color: colors.colorCharcoal,
        minWidth: 175, // mesma largura nos dois botões: os logos ficam alinhados
    },
});
