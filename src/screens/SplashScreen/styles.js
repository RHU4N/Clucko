import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorRosewood,
        alignItems: "center",
        justifyContent: "center",
    },

    background: {
        position: "absolute",
        width: "100%",
        height: "100%",
    },

    logo: {
        width: 180,
        height: 180,
    },
});