import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    // 218 no Figma, já contando os 24 da barra de status (que a SafeArea do App cobre)
    header: {
        alignItems: "center",
        paddingTop: 8,
        paddingBottom: 12,
        backgroundColor: colors.colorOffWhite,
    },
    // 132 no Figma, menos os 24 da barra de status (transparente: o fundo vem da tela)
    headerCompact: {
        alignItems: "center",
        paddingVertical: 5,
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
    menuCompact: {
        top: 38,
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
});
