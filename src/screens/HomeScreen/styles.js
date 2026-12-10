import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorOffWhite,
    },
    // 218 no Figma, já contando os 24 da barra de status (que a SafeArea do App cobre)
    header: {
        alignItems: "center",
        paddingTop: 8,
        paddingBottom: 12,
        backgroundColor: colors.colorOffWhite,
    },
    // botão 44 x 44 do Figma
    menu: {
        position: "absolute",
        left: 24,
        top: 40,
        width: 44,
        height: 44,
        borderRadius: 13,
        backgroundColor: colors.colorLightCream,
        alignItems: "center",
        justifyContent: "center",
    },
    menuIcon: {
        width: 34,
        height: 34,
        borderRadius: 9,
        backgroundColor: colors.colorDeepRose,
        alignItems: "center",
        justifyContent: "center",
    },
    search: {
        width: "100%",
        paddingHorizontal: 24,
        marginTop: 14,
    },
    body: {
        flex: 1,
    },
    content: {
        paddingTop: 8,
        paddingBottom: 24,
    },
    section: {
        marginTop: 21,
    },
    intro: {
        paddingHorizontal: 24,
    },
    title: {
        ...typography.headingH2,
        color: colors.colorDarkWine,
    },
    description: {
        ...typography.bodyS,
        color: colors.colorCharcoal,
        marginTop: 3,
    },
    quickList: {
        gap: 12,
        paddingHorizontal: 24,
        marginTop: 13,
    },
    filterList: {
        gap: 8,
        paddingHorizontal: 24,
        marginTop: 12,
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
        paddingHorizontal: 24,
        marginTop: 16,
    },
    empty: {
        ...typography.bodyM,
        color: colors.colorDarkWine,
        textAlign: "center",
        paddingHorizontal: 24,
    },
});
