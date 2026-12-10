import { Alert, Pressable, View } from "react-native"
import { Feather } from "@react-native-vector-icons/feather"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { Logo } from "../Logo"
import { SearchInput } from "../SeachInput"
import { BackgroundPattern } from "../BackgroundPattern"

// showSearch: a Home mostra a busca (com fundo próprio); a ProductDetails usa a versão compacta
export const Header = ({ showSearch = true, search, onChangeSearch }) => {
    const navigation = useNavigation()

    return (
        <View style={showSearch ? styles.header : styles.headerCompact}>
            {showSearch && (
                <BackgroundPattern
                    variant="homeHeader"
                    color={colors.colorTerracotta}
                    opacity={0.08}
                    size={0.85}
                />
            )}
            {/* O menu lateral será feito em outra etapa */}
            <Pressable
                style={[styles.menu, !showSearch && styles.menuCompact]}
                onPress={() => Alert.alert("Em breve", "O menu ainda não está disponível.")}
                accessibilityRole="button"
                accessibilityLabel="Abrir menu"
            >
                <View style={styles.menuIcon}>
                    <Feather name="menu" size={24} color={colors.colorLightCream} />
                </View>
            </Pressable>
            {/* fora das telas de entrada, a logo sempre volta para a Home */}
            <Pressable
                onPress={() => navigation.popTo("home")}
                accessibilityRole="button"
                accessibilityLabel="Voltar para a Home"
            >
                <Logo width={showSearch ? 142 : 130} height={showSearch ? 108 : 98} />
            </Pressable>
            {showSearch && (
                <View style={styles.search}>
                    <SearchInput
                        placeholder="O que vamos pedir hoje?"
                        value={search}
                        onChangeText={onChangeSearch}
                    />
                </View>
            )}
        </View>
    )
}
