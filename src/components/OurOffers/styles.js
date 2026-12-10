import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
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
        marginTop: 7,
    },
    carousel: {
        alignItems: "flex-start",
        paddingHorizontal: 24,
        paddingBottom: 12, // espaço para os cantos dos cards inclinados
        marginTop: 12,
    },
    // os cards maiores ficam por cima dos vizinhos
    regular: {
        zIndex: 1,
    },
    featured: {
        zIndex: 2,
    },
    inFront: {
        zIndex: 3,
        transform: [{ scale: 1.03 }],
    },
    indicators: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 6,
        marginTop: 6,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.colorLightGray,
    },
    dotActive: {
        width: 20,
        backgroundColor: colors.colorDeepRose,
    },
});
