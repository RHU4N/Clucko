import { useContext } from "react"
import { Alert, Pressable, Share, Text, useWindowDimensions, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { BackgroundPattern } from "../../components/BackgroundPattern"
import { BtnBack } from "../../components/BtnBack"
import { BtnPrimary } from "../../components/BtnPrimary"
import { Logo } from "../../components/Logo"
import { OrderStatus } from "../../components/OrderStatus"
import { DeliveryMap } from "../../components/DeliveryMap"
import { orderStatuses } from "../../data/orders"
import { CartContext } from "../../context/CartContext"

export const MapsScreen = () => {
    const navigation = useNavigation()
    const { width, height } = useWindowDimensions()

    // último pedido finalizado no carrinho
    const { lastOrder: order } = useContext(CartContext)

    // abaixo do frame do Figma (888 sem a barra de status) a logo e o card encolhem,
    // para sobrar espaço para o mapa acima da barra inferior
    const compact = height < 880
    const scale = Math.min(1, width / 420, height / 888) * (compact ? 0.8 : 1)

    const handleGoHome = () => navigation.navigate("homeTab", { screen: "home", pop: true })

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
                <Feather name="map-pin" size={48} color={colors.colorDeepRose} />
                <Text style={styles.notFoundTitle}>Nenhum pedido em andamento.</Text>
                <BtnPrimary
                    title="Explorar cardápio"
                    onPress={handleGoHome}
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
                    <BtnBack onPress={() => navigation.goBack()} style={styles.back} size={32} />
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
                    onPress={handleGoHome}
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
