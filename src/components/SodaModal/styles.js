import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "flex-end",
    },
    backdrop: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.colorCharcoal,
        opacity: 0.5,
    },
    sheet: {
        maxHeight: "70%",
        paddingTop: 20,
        paddingHorizontal: 24,
        backgroundColor: colors.colorWhite,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    title: {
        ...typography.headingH3,
        color: colors.colorDarkWine,
        marginBottom: 12,
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        minHeight: 56,
        paddingHorizontal: 12,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.colorWhite,
    },
    optionSelected: {
        borderColor: colors.colorDeepRose,
    },
    image: {
        width: 24,
        height: 44,
    },
    name: {
        ...typography.bodyM,
        flex: 1,
        color: colors.colorCharcoal,
    },
});
