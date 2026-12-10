import { useMemo, useState } from "react"
import { Alert, Image, ScrollView, Text, useWindowDimensions, View } from "react-native"
import { useNavigation, useRoute } from "@react-navigation/native"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { Header } from "../../components/Header"
import { BackgroundPattern } from "../../components/BackgroundPattern"
import { Tags } from "../../components/tags"
import { ComplementCard } from "../../components/ComplementCard"
import { SodaModal } from "../../components/SodaModal"
import { SpiceSelector } from "../../components/SpiceSelector"
import { QuantitySelector } from "../../components/QuantitySelector"
import { BtnPrimary } from "../../components/BtnPrimary"
import { formatPrice, products } from "../../data/products"
import { sides, sodas } from "../../data/sides"

export const ProductDetailsScreen = () => {
    const navigation = useNavigation()
    const route = useRoute()
    const { width, height } = useWindowDimensions()

    const productId = route.params?.productId
    const product = products.find((item) => item.id === productId)

    const [quantity, setQuantity] = useState(1)
    const [selectedExtras, setSelectedExtras] = useState([])
    const [spiceLevel, setSpiceLevel] = useState("medium")
    const [selectedSoda, setSelectedSoda] = useState(null) // refri incluso
    const [selectedExtraSoda, setSelectedExtraSoda] = useState(null) // refri extra
    const [sodaTarget, setSodaTarget] = useState(null) // de qual card o seletor foi aberto

    // Total em centavos inteiros, para não ter erro de número decimal
    const total = useMemo(() => {
        if (!product) return 0

        const extrasTotal = sides
            .filter((side) => selectedExtras.includes(side.id))
            .reduce((sum, side) => sum + Math.round(side.price * 100), 0)

        const productPrice = Math.round(product.price * 100)

        return ((productPrice + extrasTotal) * quantity) / 100
    }, [product, selectedExtras, quantity])

    if (!product) {
        return (
            <View style={styles.notFound}>
                <Text style={styles.sectionTitle}>Produto não encontrado.</Text>
                <BtnPrimary
                    title="Voltar para o início"
                    onPress={() => navigation.popTo("home")}
                    style={styles.notFoundButton}
                    textStyle={styles.buttonText}
                />
            </View>
        )
    }

    // 281 no frame 420 x 912 do Figma: diminui pela largura ou pela altura, o que for menor
    const imageSize = Math.min(Math.ceil((width * 281) / 420), Math.ceil((height * 281) / 912))
    // o painel branco cobre a sobra transparente de baixo da foto
    const imageOverlap = Math.ceil((imageSize * 19) / 281)

    // só entram as tags que o produto tem
    const tags = [
        product.promotion && { title: "Oferta", icon: "tag", backgroundColor: colors.colorButterYellow },
        product.crispy && { title: "Crocante", icon: "zap", backgroundColor: colors.colorLightPeach },
        product.freeDelivery && { title: "Frete grátis", icon: "truck", backgroundColor: colors.colorLightCream },
        product.rating && {
            title: `${product.rating.toFixed(1).replace(".", ",")} (${product.reviewCount})`,
            icon: "star",
            backgroundColor: colors.colorLightRose,
        },
    ].filter(Boolean)

    const productSides = [...product.includedSides, ...product.availableExtras].map((id) =>
        sides.find((side) => side.id === id)
    )

    const toggleExtra = (id) => {
        setSelectedExtras((current) =>
            current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
        )
    }

    // escolher o sabor não marca o refri extra: quem marca é o toque no card
    const handleSelectSoda = (sodaId) => {
        if (sodaTarget === "extraSoda") {
            setSelectedExtraSoda(sodaId)
        } else {
            setSelectedSoda(sodaId)
        }
        setSodaTarget(null)
    }

    const handleAddToCart = () => {
        // objeto que a futura CartScreen vai receber
        const orderItem = {
            productId: product.id,
            quantity,
            spiceLevel,
            selectedExtras,
            sodaId: selectedSoda,
            extraSodaId: selectedExtras.includes("extraSoda") ? selectedExtraSoda : null,
            total,
        }

        console.log("Pedido preparado:", orderItem)
        Alert.alert("Em breve", "O carrinho ainda não foi implementado, então o pedido não foi salvo.")
    }

    return (
        <View style={styles.container}>
            {/* Parte fixa: header, informações e foto */}
            <View>
                <BackgroundPattern
                    variant="productDetails"
                    color={colors.colorTerracotta}
                    opacity={0.08}
                    size={0.85}
                />
                <Header showSearch={false} />
                <View style={styles.overview}>
                    <View style={styles.nameBox}>
                        <Text style={styles.name}>{product.title}</Text>
                        <Text style={styles.subtitle}>{product.subtitle}</Text>
                    </View>
                    <View style={styles.priceBox}>
                        <Text style={styles.price}>{formatPrice(product.price)}</Text>
                        <Text style={styles.priceHelper}>por combo</Text>
                    </View>
                </View>
                <Image
                    source={product.image}
                    style={[styles.photo, { width: imageSize, height: imageSize }]}
                    resizeMode="contain"
                />
            </View>

            {/* Painel: a view de fora desenha a linha curva, a de dentro é a folha branca */}
            <View style={[styles.panel, { marginTop: -imageOverlap }]}>
                <View style={styles.sheet}>
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.content}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.block}>
                            <Text style={styles.detailsTitle}>{product.detailsTitle}</Text>
                            <Text style={styles.detailsDescription}>{product.detailsDescription}</Text>
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.tagList}
                        >
                            {tags.map((tag) => (
                                <Tags
                                    key={tag.title}
                                    title={tag.title}
                                    icon={tag.icon}
                                    backgroundColor={tag.backgroundColor}
                                />
                            ))}
                        </ScrollView>

                        <View style={[styles.block, styles.comboIntro]}>
                            <Text style={styles.sectionTitle}>Monte seu combo</Text>
                            <Text style={styles.sectionDescription}>
                                Confira os inclusos e escolha seus extras.
                            </Text>
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.sideList}
                        >
                            {productSides.map((side) => {
                                const isExtra = product.availableExtras.includes(side.id)
                                const sodaId = side.id === "extraSoda" ? selectedExtraSoda : selectedSoda
                                const soda = side.isSoda && sodas.find((item) => item.id === sodaId)

                                return (
                                    <ComplementCard
                                        key={side.id}
                                        img={soda ? soda.image : side.image}
                                        imgSize={soda ? styles.sodaCan : side.imageSize}
                                        title={side.title}
                                        include={isExtra ? `+ ${formatPrice(side.price)}` : "Incluso"}
                                        backgroundColor={side.backgroundColor}
                                        selected={selectedExtras.includes(side.id)}
                                        onPress={isExtra ? () => toggleExtra(side.id) : undefined}
                                        onSodaPress={side.isSoda ? () => setSodaTarget(side.id) : undefined}
                                    />
                                )
                            })}
                        </ScrollView>

                        <View style={styles.block}>
                            <View style={[styles.divider, styles.firstDivider]} />

                            <View style={styles.controls}>
                                <View style={styles.spice}>
                                    <SpiceSelector level={spiceLevel} onChange={setSpiceLevel} />
                                </View>
                                <View style={styles.quantity}>
                                    <Text style={styles.controlTitle} numberOfLines={1} adjustsFontSizeToFit>
                                        Quantidade
                                    </Text>
                                    <View style={styles.stepper}>
                                        <QuantitySelector
                                            quantity={quantity}
                                            onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
                                            onIncrease={() => setQuantity((current) => current + 1)}
                                        />
                                    </View>
                                </View>
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.order}>
                                <View>
                                    <Text style={styles.totalLabel}>Total do pedido</Text>
                                    <Text style={styles.total}>{formatPrice(total)}</Text>
                                </View>
                                <BtnPrimary
                                    title="Adicionar ao carrinho"
                                    onPress={handleAddToCart}
                                    style={styles.button}
                                    textStyle={styles.buttonText}
                                />
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </View>

            <SodaModal
                visible={sodaTarget !== null}
                selectedId={sodaTarget === "extraSoda" ? selectedExtraSoda : selectedSoda}
                onSelect={handleSelectSoda}
                onClose={() => setSodaTarget(null)}
            />
        </View>
    )
}
