import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { TAB_BAR_OVERLAP } from "../../components/CustomBottomTab/style";
import { typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorOffWhite,
    },
    body: {
        flex: 1,
    },
    content: {
        paddingTop: 8,
        paddingBottom: 24 + TAB_BAR_OVERLAP,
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
