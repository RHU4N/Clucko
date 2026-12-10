import { useContext, useMemo } from "react"
import { Alert, Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { Logo } from "../../components/Logo"
import { CardOrder } from "../../components/CardOrder"
import { BtnPrimary } from "../../components/BtnPrimary"
import { BackgroundPattern } from "../../components/BackgroundPattern"
import { CartContext } from "../../context/CartContext"
import { formatPrice, products } from "../../data/products"
import { calculateItemTotal, DELIVERY_FEE_IN_CENTS } from "../../data/pricing"

export const CartScreen = () => {
    const navigation = useNavigation()
    const { width, height } = useWindowDimensions()
    const { cartItems, removeItem, increaseQuantity, decreaseQuantity, finishOrder } = useContext(CartContext)

    const isEmpty = cartItems.length === 0
    const compact = height < 700 // telas baixas: sobra mais espaço para a lista
    const sidePadding = width < 400 ? 24 : 38

    // valores em centavos inteiros
    const summary = useMemo(() => {
        const quantity = cartItems.reduce((sum, item) => sum + item.quantity, 0)
        const subtotal = cartItems.reduce((sum, item) => sum + calculateItemTotal(item), 0)
        const deliveryFee = isEmpty ? 0 : DELIVERY_FEE_IN_CENTS

        return { quantity, subtotal, deliveryFee, total: subtotal + deliveryFee }
    }, [cartItems, isEmpty])

    const handleDecrease = (item) => {
        if (item.quantity > 1) {
            decreaseQuantity(item.id)
            return
        }

        const product = products.find((p) => p.id === item.productId)

        Alert.alert("Remover item", `Deseja remover ${product.title} do carrinho?`, [
            { text: "Cancelar", style: "cancel" },
            { text: "Remover", style: "destructive", onPress: () => removeItem(item.id) },
        ])
    }

    const handleFinishOrder = () => {
        // isFocused: um segundo toque rápido não cria outro pedido
        if (isEmpty || !navigation.isFocused()) return

        // pedido simulado, com uma cópia dos itens (o carrinho é esvaziado em seguida)
        const order = {
            id: Date.now(),
            items: cartItems.map((item) => ({ ...item, selectedExtras: [...item.selectedExtras] })),
            subtotal: summary.subtotal / 100,
            deliveryFee: summary.deliveryFee / 100,
            total: summary.total / 100,
            status: "confirmed",
            estimatedSeconds: 868,
            estimatedEndsAt: Date.now() + 868 * 1000,
            createdAt: new Date().toISOString(),
        }

        finishOrder(order)
        // a aba Início volta para a Home e o acompanhamento abre na aba Pedidos
        navigation.navigate("homeTab", { screen: "home", pop: true })
        navigation.navigate("maps")
        Alert.alert("Pedido simulado", "Esta é uma demonstração: nenhum pagamento foi feito.")
    }

    return (
        <View style={styles.container}>
            {/* header fixo e lista de produtos, com o fundo decorativo atrás */}
            <View style={styles.top}>
                <BackgroundPattern
                    variant="cart"
                    color={colors.colorTerracotta}
                    opacity={0.08}
                    size={0.85}
                />

                <View style={[styles.header, { paddingLeft: sidePadding, paddingRight: sidePadding }]}>
                    <Text style={styles.screenTitle} numberOfLines={1} adjustsFontSizeToFit>
                        Carrinho
                    </Text>
                    {/* fora das telas de entrada, a logo sempre volta para a Home */}
                    <Pressable
                        onPress={() => navigation.navigate("homeTab", { screen: "home", pop: true })}
                        accessibilityRole="button"
                        accessibilityLabel="Voltar para a Home"
                    >
                        <Logo width={compact ? 100 : 130} height={compact ? 76 : 98} />
                    </Pressable>
                </View>

                <ScrollView
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                >
                    {cartItems.map((item) => (
                        <CardOrder
                            key={item.id}
                            order={item}
                            onIncrease={() => increaseQuantity(item.id)}
                            onDecrease={() => handleDecrease(item)}
                        />
                    ))}

                    {isEmpty && (
                        <View style={styles.empty}>
                            {/* em telas baixas o ícone sai, para o botão não ficar escondido */}
                            {!compact && <Feather name="shopping-cart" size={48} color={colors.colorDeepRose} />}
                            <Text style={styles.emptyTitle}>Seu carrinho está vazio.</Text>
                            <Text style={styles.emptyText}>
                                Adicione seus favoritos e aproveite o sabor do Clucko.
                            </Text>
                            <BtnPrimary
                                title="Explorar cardápio"
                                onPress={() => navigation.navigate("homeTab", { screen: "home", pop: true })}
                                style={styles.emptyButton}
                                textStyle={styles.buttonText}
                            />
                        </View>
                    )}
                </ScrollView>
            </View>

            {/* Resumo fixo: a view de fora desenha a linha curva, a de dentro é a folha branca */}
            <View style={styles.panel}>
                <View style={[styles.sheet, compact && styles.sheetCompact]}>
                    <Text style={styles.summaryTitle}>Resumo do pedido</Text>

                    <View style={styles.row}>
                        <Text style={styles.label}>
                            Subtotal ({summary.quantity} {summary.quantity === 1 ? "item" : "itens"})
                        </Text>
                        <Text style={styles.value}>{formatPrice(summary.subtotal / 100)}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text style={styles.label}>Taxa de entrega</Text>
                        <Text style={styles.fee}>
                            {summary.deliveryFee === 0 ? "Grátis" : formatPrice(summary.deliveryFee / 100)}
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={[styles.row, styles.totalRow]}>
                        <Text style={styles.totalLabel}>Total do pedido</Text>
                        <Text style={[styles.total, width < 400 && styles.totalSmall]}>
                            {formatPrice(summary.total / 100)}
                        </Text>
                    </View>

                    <BtnPrimary
                        title="Finalizar pedido"
                        onPress={handleFinishOrder}
                        disabled={isEmpty}
                        style={[styles.button, compact && styles.buttonCompact]}
                        textStyle={styles.buttonText}
                    />
                </View>
            </View>
        </View>
    )
}
