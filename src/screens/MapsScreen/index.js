import { Alert, Pressable, Share, Text, useWindowDimensions, View } from "react-native"
import { useNavigation, useRoute } from "@react-navigation/native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { BackgroundPattern } from "../../components/BackgroundPattern"
import { BtnBack } from "../../components/BtnBack"
import { BtnPrimary } from "../../components/BtnPrimary"
import { Logo } from "../../components/Logo"
import { OrderStatus } from "../../components/OrderStatus"
import { DeliveryMap } from "../../components/DeliveryMap"
import { orders, orderStatuses } from "../../data/orders"

export const MapsScreen = () => {
    const navigation = useNavigation()
    const route = useRoute()
    const { width, height } = useWindowDimensions()

    // pedido vindo do carrinho; sem ele, busca pelo id (sem id: o demonstrativo, para testes)
    const orderId = route.params?.orderId ?? orders[0].id
    const order = route.params?.order ?? orders.find((item) => item.id === orderId)

    // 420 x 888 é o frame do Figma sem a barra de status; em telas menores a logo diminui
    const scale = Math.min(1, width / 420, height / 888)
    const compact = height < 760

    const handleBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack()
        } else {
            navigation.popTo("home")
        }
    }

    const handleShare = async () => {
        const status = orderStatuses.find((item) => item.id === order.status)

        try {
            await Share.share({
                message: `Pedido #${order.id} — Clucko\nStatus: ${status?.title ?? "indisponível"}`,
            })
        } catch (error) {
            Alert.alert("Ops", "Não foi possível compartilhar o pedido.")
        }
    }

    if (!order) {
        return (
            <View style={styles.notFound}>
                <Text style={styles.title}>Pedido não encontrado.</Text>
                <BtnPrimary
                    title="Voltar para o início"
                    onPress={() => navigation.popTo("home")}
                    style={styles.notFoundButton}
                    textStyle={styles.notFoundText}
                />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            {/* Parte de cima: o fundo decorativo fica só aqui, nunca sobre o mapa */}
            <View style={styles.top}>
                <BackgroundPattern
                    variant="maps"
                    color={colors.colorTerracotta}
                    opacity={0.08}
                    size={0.85}
                />

                <View style={styles.header}>
                    <BtnBack onPress={handleBack} style={styles.back} size={32} />
                    <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
                        Acompanhe seu pedido
                    </Text>
                    <Pressable
                        style={styles.share}
                        onPress={handleShare}
                        hitSlop={10}
                        accessibilityRole="button"
                        accessibilityLabel="Compartilhar pedido"
                    >
                        <Feather name="share-2" size={26} color={colors.colorDarkWine} />
                    </Pressable>
                </View>

                {/* fora das telas de entrada, a logo sempre volta para a Home */}
                <Pressable
                    style={styles.logo}
                    onPress={() => navigation.popTo("home")}
                    accessibilityRole="button"
                    accessibilityLabel="Voltar para a Home"
                >
                    <Logo width={Math.ceil(150 * scale)} height={Math.ceil(114 * scale)} />
                </Pressable>

                <View style={compact ? styles.statusCompact : styles.status}>
                    <OrderStatus key={order.id} order={order} compact={compact} />
                </View>
            </View>

            <DeliveryMap />
        </View>
    )
}
