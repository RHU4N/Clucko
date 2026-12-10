import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 372 x 52 no Figma
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: 13,
        width: "100%",
        height: 52,
        paddingHorizontal: 15,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 16,
    },
    icon: {
        width: 23,
        height: 23,
    },
    input: {
        ...typography.inputValue,
        flex: 1,
        color: colors.colorCharcoal,
        paddingVertical: 0, // remove o espaço extra padrão do Android
    },
});
