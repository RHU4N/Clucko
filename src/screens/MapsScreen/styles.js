import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorOffWhite,
    },
    // o mapa começa 12 abaixo do card
    top: {
        paddingBottom: 12,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 24,
        paddingTop: 5,
    },
    back: {
        alignSelf: "center",
        marginLeft: 0,
    },
    title: {
        ...typography.headingH3,
        flex: 1,
        textAlign: "center",
        color: colors.colorDarkWine,
    },
    share: {
        width: 32,
        height: 32,
        alignItems: "center",
        justifyContent: "center",
    },
    logo: {
        alignSelf: "center",
        marginTop: 4,
    },
    status: {
        marginTop: 5,
    },
    statusCompact: {
        marginTop: 2,
    },

    // -=-=-=-=- pedido não encontrado -=-=-=-=-
    notFound: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
        backgroundColor: colors.colorOffWhite,
    },
    notFoundTitle: {
        ...typography.headingH3,
        color: colors.colorDarkWine,
        textAlign: "center",
    },
    notFoundButton: {
        height: 52,
    },
    notFoundText: {
        ...typography.buttonM,
    },
});
