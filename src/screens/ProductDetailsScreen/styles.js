import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { TAB_BAR_OVERLAP } from "../../components/CustomBottomTab/style";
import { fontWeights, typography } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorOffWhite,
    },

    // -=-=-=-=- parte de cima -=-=-=-=-
    overview: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 6,
        paddingHorizontal: 24,
    },
    // ocupa o que sobrar: nomes grandes quebram a linha sem encostar no preço
    nameBox: {
        flex: 1,
    },
    name: {
        ...typography.headingH1,
        color: colors.colorDarkWine,
    },
    subtitle: {
        ...typography.labelS,
        color: colors.colorDeepRose,
        textTransform: "uppercase",
    },
    priceBox: {
        alignItems: "flex-end",
        marginTop: 7,
    },
    price: {
        ...typography.priceProduct,
        color: colors.colorDeepRose,
    },
    priceHelper: {
        ...typography.bodyS,
        color: colors.colorCharcoal,
    },
    photo: {
        alignSelf: "center",
    },

    // -=-=-=-=- painel -=-=-=-=-
    // os 2px que aparecem acima da folha branca formam a linha curva (sem borda nas laterais)
    panel: {
        flex: 1,
        paddingTop: 2,
        backgroundColor: colors.colorDarkWine,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
    },
    sheet: {
        flex: 1,
        backgroundColor: colors.colorWhite,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: "hidden",
    },
    // começa abaixo da curva, que fica parada
    scroll: {
        marginTop: 20,
    },
    content: {
        paddingBottom: 24 + TAB_BAR_OVERLAP,
    },
    block: {
        paddingHorizontal: 24,
    },
    detailsTitle: {
        ...typography.headingH2,
        color: colors.colorDarkWine,
    },
    detailsDescription: {
        ...typography.bodyM,
        color: colors.colorCharcoal,
        marginTop: 1,
    },
    tagList: {
        gap: 6,
        paddingHorizontal: 24,
        marginTop: 8,
    },
    comboIntro: {
        marginTop: 18,
    },
    sectionTitle: {
        ...typography.headingH3,
        color: colors.colorDarkWine,
    },
    sectionDescription: {
        ...typography.bodyS,
        color: colors.colorCharcoal,
        marginTop: 2,
    },
    sideList: {
        gap: 8,
        paddingHorizontal: 24,
        marginTop: 7,
    },
    // lata de um sabor escolhido
    sodaCan: {
        width: 44,
        height: 62,
    },

    // -=-=-=-=- picância, quantidade e total -=-=-=-=-
    divider: {
        height: 1,
        marginTop: 12,
        backgroundColor: colors.colorLightGray,
    },
    firstDivider: {
        marginBottom: 15,
    },
    // 208 + 16 + 148 no Figma: em telas menores encolhem na mesma proporção
    controls: {
        flexDirection: "row",
        gap: 16,
    },
    spice: {
        flex: 208,
    },
    quantity: {
        flex: 148,
    },
    controlTitle: {
        ...typography.headingH3,
        fontWeight: fontWeights.bold,
        color: colors.colorDarkWine,
    },
    stepper: {
        marginTop: 16,
    },
    order: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 14,
    },
    totalLabel: {
        ...typography.labelS,
        color: colors.colorDeepRose,
    },
    total: {
        ...typography.priceProduct,
        color: colors.colorDeepRose,
        marginTop: 5,
    },
    // 216 x 52 no Figma
    button: {
        flex: 1,
        maxWidth: 216,
        height: 52,
    },
    buttonText: {
        ...typography.buttonM,
    },

    // -=-=-=-=- produto não encontrado -=-=-=-=-
    notFound: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
        backgroundColor: colors.colorOffWhite,
    },
    notFoundButton: {
        height: 52,
    },
});
