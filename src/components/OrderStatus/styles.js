import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // 372 x 192 no Figma, margens de 24
    card: {
        marginHorizontal: 24,
        paddingTop: 9,
        paddingBottom: 14,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 20,
    },
    cardCompact: {
        paddingTop: 4,
        paddingBottom: 8,
    },
    message: {
        ...typography.headingH3,
        color: colors.colorDarkWine,
        textAlign: "center",
        paddingHorizontal: 10,
    },
    helper: {
        ...typography.bodyS,
        color: colors.colorGray,
        textAlign: "center",
        marginTop: 2,
    },
    timer: {
        ...typography.priceTotal,
        color: colors.colorDeepRose,
        textAlign: "center",
    },
    line: {
        height: 1,
        marginTop: 6,
        marginHorizontal: 19,
        backgroundColor: colors.colorLightGray,
    },
    lineCompact: {
        marginTop: 2,
    },
    title: {
        ...typography.labelM,
        color: colors.colorDarkWine,
        marginTop: 7,
        marginHorizontal: 19,
    },
    // quatro colunas iguais: o centro de cada uma fica em 12,5% / 37,5% / 62,5% / 87,5%
    steps: {
        flexDirection: "row",
        marginTop: 7,
    },
    stepsCompact: {
        marginTop: 3,
    },
    track: {
        position: "absolute",
        left: "12.5%",
        right: "12.5%",
        top: 7, // no meio da bolinha de 18
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.colorLightGray,
    },
    trackFill: {
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.colorDeepRose,
    },
    step: {
        flex: 1,
        alignItems: "center",
    },
    marker: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: colors.colorLightGray,
        alignItems: "center",
        justifyContent: "center",
    },
    markerActive: {
        backgroundColor: colors.colorDeepRose,
    },
    centerDone: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.colorWhite,
    },
    centerCurrent: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.colorWarmYellow,
    },
    stepText: {
        ...typography.labelS,
        color: colors.colorCharcoal,
        marginTop: 5,
    },
    stepTextCurrent: {
        color: colors.colorDeepRose,
    },
});
