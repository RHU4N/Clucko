import { useMemo, useState } from "react"
import {
    KeyboardAvoidingView,
    ScrollView,
    Text,
    useWindowDimensions,
    View,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { Header } from "../../components/Header"
import { OurOffers } from "../../components/OurOffers"
import { OffersCard } from "../../components/OffersCard"
import { FilterMenuCard } from "../../components/filtrerMenuCard"
import { MenuCard } from "../../components/MenuCard"
import { BackgroundPattern } from "../../components/BackgroundPattern"
import { products } from "../../data/products"
import { categories } from "../../data/categories"
import { quickOffers } from "../../data/offers"

// deixa o texto em minúsculas e sem acentos ("Cluckão" -> "cluckao")
const normalize = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

export const HomeScreen = () => {
    const { width } = useWindowDimensions()
    const navigation = useNavigation()

    const [search, setSearch] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("all")

    // Só recalcula a lista quando a busca ou a categoria mudam
    const filteredProducts = useMemo(() => {
        const searchText = normalize(search.trim())

        return products.filter((product) => {
            const matchesCategory =
                selectedCategory === "all" || product.categories.includes(selectedCategory)

            const matchesSearch =
                normalize(product.title).includes(searchText) ||
                normalize(product.description).includes(searchText)

            return matchesCategory && matchesSearch
        })
    }, [search, selectedCategory])

    // Cards e botões abrem a ProductDetails do produto escolhido (o carrinho é de outra etapa)
    const handleProductPress = (productId) => {
        navigation.navigate("details", { productId })
    }

    // 2 colunas: tela - margens (24 + 24) - espaço entre elas (12)
    // (floor: arredondar para cima faria o segundo card cair para a linha de baixo)
    const menuCardWidth = Math.floor((width - 60) / 2)

    // 350 no Figma; em telas menores diminui para o próximo card continuar aparecendo
    const quickCardWidth = Math.min(350, width - 56)

    return (
        <View style={styles.container}>
            {/* Header fixo: fica fora do ScrollView e tem fundo próprio */}
            <Header search={search} onChangeSearch={setSearch} />

            <KeyboardAvoidingView style={styles.body} behavior="padding">
                <BackgroundPattern
                    variant="home"
                    color={colors.colorTerracotta}
                    opacity={0.08}
                    size={0.85}
                />
                <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Pegar algo em react bites que faça os cards terem efeito de sobreposição e quando passa o maouse ele vai pra frente se destacando */}
                    {/* Feito em components/OurOffers: no celular não existe mouse, então tocar no card traz ele pra frente */}
                    <OurOffers onProductPress={handleProductPress} />

                    <View style={styles.section}>
                        <View style={styles.intro}>
                            <Text style={styles.title}>Ofertas rápidas</Text>
                            <Text style={styles.description}>Seu favorito por um preço especial.</Text>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.quickList}
                            keyboardShouldPersistTaps="handled"
                        >
                            {quickOffers.map((offer) => {
                                const product = products.find((item) => item.id === offer.productId)

                                return (
                                    <OffersCard
                                        key={offer.productId}
                                        image={product.image}
                                        title={product.title}
                                        description={offer.description}
                                        price={product.price}
                                        onPress={() => handleProductPress(product.id)}
                                        style={{ width: quickCardWidth }}
                                    />
                                )
                            })}
                        </ScrollView>
                    </View>

                    <View style={styles.section}>
                        <View style={styles.intro}>
                            <Text style={styles.title}>Nosso cardápio</Text>
                            <Text style={styles.description}>Escolha o que vai matar sua fome.</Text>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.filterList}
                            keyboardShouldPersistTaps="handled"
                        >
                            {categories.map((category) => (
                                <FilterMenuCard
                                    key={category.id}
                                    icon={category.image}
                                    title={category.title}
                                    selected={selectedCategory === category.id}
                                    onPress={() => setSelectedCategory(category.id)}
                                />
                            ))}
                        </ScrollView>

                        <View style={styles.grid}>
                            {filteredProducts.map((product) => (
                                <MenuCard
                                    key={product.id}
                                    image={product.image}
                                    title={product.title}
                                    description={product.description}
                                    price={product.price}
                                    onPress={() => handleProductPress(product.id)}
                                    onAddPress={() => handleProductPress(product.id)}
                                    style={{ width: menuCardWidth }}
                                />
                            ))}
                        </View>

                        {filteredProducts.length === 0 && (
                            <Text style={styles.empty}>Nenhum produto encontrado.</Text>
                        )}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    )
}
