import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorRosewood,
        alignItems: "center",
        justifyContent: "center",
    },

    // símbolo C + marca d'água (25%) já combinados no asset: 239 x 256 no Figma
    logo: {
        width: 239,
        height: 256,
    },
});
