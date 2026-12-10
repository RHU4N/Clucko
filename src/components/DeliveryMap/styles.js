import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    // ocupa o resto da tela
    container: {
        flex: 1,
        overflow: "hidden",
        backgroundColor: colors.colorMapGround,
    },
    map: {
        position: "absolute",
    },
    // 388 x 44 no Figma
    legend: {
        position: "absolute",
        top: 8,
        left: 16,
        right: 16,
        height: 44,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 12,
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 12,
    },
    legendLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.colorDeepRose,
    },
    legendTitle: {
        ...typography.labelS,
        color: colors.colorDarkWine,
    },
    legendNote: {
        ...typography.captionRegular,
        color: colors.colorGray,
    },
    // 144 x 36 no Figma, embaixo da legenda
    routeLabel: {
        position: "absolute",
        top: 64,
        right: 16,
        width: 144,
        height: 36,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.colorWhite,
        borderWidth: 1,
        borderColor: colors.colorLightGray,
        borderRadius: 12,
    },
    routeText: {
        ...typography.labelM,
        color: colors.colorDarkWine,
    },
});
