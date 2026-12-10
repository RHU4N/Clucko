import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { typography } from "../../themes/fonts";

// Figma: componente de 112 de altura, com a barra de 78 começando em y = 34
const HEIGHT = 112;
const SURFACE_HEIGHT = 78;
// os cantos arredondados ficam por cima do fim da tela
export const CORNER_RADIUS = 22;

// quanto a barra passa por cima da tela: o botão do carrinho e os cantos arredondados
// (as telas somam esse valor no fim do conteúdo para não esconder nada)
export const TAB_BAR_OVERLAP = HEIGHT - SURFACE_HEIGHT + CORNER_RADIUS;

export const styles = StyleSheet.create({
    // margem negativa: a tela passa por trás da parte transparente e dos cantos
    // (a área segura de baixo já é aplicada no App.js, por isso não é somada aqui)
    container: {
        height: HEIGHT,
        marginTop: -TAB_BAR_OVERLAP,
    },
    surface: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: SURFACE_HEIGHT,
        backgroundColor: colors.colorDeepRose,
        borderTopLeftRadius: CORNER_RADIUS,
        borderTopRightRadius: CORNER_RADIUS,
    },
    // cinco colunas iguais (20% cada)
    items: {
        flex: 1,
        flexDirection: "row",
        alignItems: "flex-end",
    },
    tab: {
        flex: 1,
        height: SURFACE_HEIGHT,
        alignItems: "center",
    },
    tabCentral: {
        height: HEIGHT,
    },
    highlight: {
        width: 44,
        height: 31,
        marginTop: 8,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 16,
        // sem uma cor inicial o Android perde o arredondamento quando o destaque aparece
        backgroundColor: "transparent",
        overflow: "hidden",
    },
    highlightSelected: {
        backgroundColor: colors.colorLightCream,
    },
    ring: {
        width: 72,
        height: 72,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 36,
        backgroundColor: colors.colorOffWhite,
    },
    circle: {
        width: 62,
        height: 62,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 31,
        backgroundColor: colors.colorButterYellow,
    },
    circleSelected: {
        backgroundColor: colors.colorWarmYellow,
    },
    // o texto fica a 80 do topo em todas as abas
    label: {
        ...typography.navigationLabel,
        color: colors.colorWhite,
        marginTop: 7,
    },
    labelCentral: {
        marginTop: 8,
    },
    labelSelected: {
        color: colors.colorWarmYellow,
    },
});
