import { Alert, Pressable, Text, View } from "react-native"
import { Feather } from "@react-native-vector-icons/feather"
import { CommonActions } from "@react-navigation/native"
import { styles } from "./style"
import { colors } from "../../themes/colors"

// Itens na ordem do Figma. Sem "route" a tela ainda não existe: só mostra um aviso
const tabs = [
    { label: "Início", icon: "home", route: "homeTab" },
    { label: "Favoritos", icon: "heart" },
    { label: "Carrinho", icon: "shopping-cart", route: "cart", central: true },
    { label: "Pedidos", icon: "map-pin", route: "maps" },
    { label: "Perfil", icon: "user" },
]

// Barra inferior própria. A aba ativa vem sempre do estado do React Navigation
export const CustomBottomTab = ({ state, navigation }) => {
    const handlePress = (tab, route, selected) => {
        if (!route) {
            Alert.alert(tab.label, "Funcionalidade em desenvolvimento")
            return
        }

        const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true })

        if (!selected && !event.defaultPrevented) {
            navigation.dispatch({ ...CommonActions.navigate(route), target: state.key })
        }
    }

    return (
        // box-none: a parte transparente da barra não bloqueia os toques na tela atrás
        <View style={styles.container} pointerEvents="box-none">
            <View style={styles.surface} />

            <View style={styles.items} pointerEvents="box-none">
                {tabs.map((tab) => {
                    const route = state.routes.find((item) => item.name === tab.route)
                    const selected = Boolean(route) && state.routes[state.index].key === route.key

                    return (
                        <Pressable
                            key={tab.label}
                            style={[styles.tab, tab.central && styles.tabCentral]}
                            onPress={() => handlePress(tab, route, selected)}
                            onLongPress={() =>
                                route && navigation.emit({ type: "tabLongPress", target: route.key })
                            }
                            accessibilityRole="tab"
                            accessibilityState={{ selected }}
                            accessibilityLabel={tab.label}
                        >
                            {tab.central ? (
                                <View style={styles.ring}>
                                    <View style={[styles.circle, selected && styles.circleSelected]}>
                                        <Feather name={tab.icon} size={30} color={colors.colorDarkWine} />
                                    </View>
                                </View>
                            ) : (
                                <View style={[styles.highlight, selected && styles.highlightSelected]}>
                                    <Feather
                                        name={tab.icon}
                                        size={24}
                                        color={selected ? colors.colorDarkWine : colors.colorWhite}
                                    />
                                </View>
                            )}

                            <Text
                                style={[
                                    styles.label,
                                    tab.central && styles.labelCentral,
                                    selected && styles.labelSelected,
                                ]}
                                numberOfLines={1}
                                maxFontSizeMultiplier={1.2}
                            >
                                {tab.label}
                            </Text>
                        </Pressable>
                    )
                })}
            </View>
        </View>
    )
}
