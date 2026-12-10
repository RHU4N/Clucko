import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    label: {
        ...typography.labelM,
        color: colors.colorDarkWine,
        marginBottom: 3,
    },
    // caixa do campo: 49 de altura no Figma
    field: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        height: 49,
        paddingHorizontal: 14,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorGray,
        borderRadius: 12,
    },
    input: {
        ...typography.inputValue,
        flex: 1,
        color: colors.colorCharcoal,
        paddingVertical: 0, // remove o espaço extra padrão do Android
    },
    hint: {
        ...typography.inputHelper,
        color: colors.colorCharcoal,
        marginTop: 5,
    },
});
