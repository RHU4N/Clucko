import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { TAB_BAR_OVERLAP } from "../../components/CustomBottomTab/style";
import { fontSizes, typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorOffWhite,
    },
    top: {
        flex: 1,
    },
    // 140 no Figma, menos os 24 da barra de status
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        paddingTop: 5,
        paddingBottom: 13,
    },
    screenTitle: {
        ...typography.headingH1,
        flexShrink: 1,
        fontSize: fontSizes.size40,
        lineHeight: 52, // 32 no Figma cortaria as letras
        color: colors.colorDarkWine,
        marginTop: 16,
    },
    list: {
        flex: 1,
    },
    listContent: {
        flexGrow: 1,
        gap: 12,
        paddingHorizontal: 24,
        paddingBottom: 12,
    },

    // -=-=-=-=- carrinho vazio -=-=-=-=-
    empty: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    emptyTitle: {
        ...typography.headingH3,
        color: colors.colorDarkWine,
        textAlign: "center",
    },
    emptyText: {
        ...typography.bodyS,
        color: colors.colorCharcoal,
        textAlign: "center",
    },
    emptyButton: {
        height: 48,
        marginTop: 8,
    },

    // -=-=-=-=- resumo -=-=-=-=-
    panel: {
        paddingTop: 1,
        backgroundColor: colors.colorDarkWine,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
    },
    sheet: {
        paddingTop: 11,
        paddingBottom: 12 + TAB_BAR_OVERLAP,
        paddingHorizontal: 24,
        backgroundColor: colors.colorWhite,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    sheetCompact: {
        paddingTop: 6,
        paddingBottom: 4 + TAB_BAR_OVERLAP,
    },
    summaryTitle: {
        ...typography.headingH2,
        color: colors.colorDarkWine,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 6,
    },
    label: {
        ...typography.bodyM,
        color: colors.colorCharcoal,
    },
    value: {
        ...typography.priceSmall,
        color: colors.colorDarkWine,
    },
    fee: {
        ...typography.buttonM,
        color: colors.colorDeepRose,
    },
    divider: {
        height: 1,
        marginTop: 8,
        marginBottom: 2,
        backgroundColor: colors.colorLightGray,
    },
    totalLabel: {
        ...typography.headingH3,
        color: colors.colorDarkWine,
    },
    // valores muito grandes descem para a linha de baixo em vez de serem cortados
    totalRow: {
        flexWrap: "wrap",
        rowGap: 0,
    },
    total: {
        ...typography.priceTotal,
        marginLeft: "auto",
        color: colors.colorDeepRose,
    },
    totalSmall: {
        fontSize: fontSizes.size24,
    },
    // 372 x 54 no Figma
    button: {
        width: "100%",
        height: 54,
        marginTop: 17,
    },
    buttonCompact: {
        height: 48,
        marginTop: 8,
    },
    buttonText: {
        ...typography.buttonL,
    },
});
