import { useRef, useState } from "react";
import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { styles } from "./styles";
import { ProductionCard } from "../ProductionCard";
import { offers } from "../../data/offers";
import { products } from "../../data/products";

// Carrossel principal da Home
export const OurOffers = ({ onProductPress }) => {
    const { width } = useWindowDimensions();
    const [activeIndex, setActiveIndex] = useState(0); // bolinha ativa
    const [frontIndex, setFrontIndex] = useState(null); // card tocado (vem para a frente)

    // Centro real de cada card, guardado quando ele é desenhado
    const centers = useRef([]);

    // O card em destaque é o que está mais perto do meio da tela
    const handleScroll = (event) => {
        const middle = event.nativeEvent.contentOffset.x + width / 2;
        let closest = 0;

        centers.current.forEach((center, index) => {
            if (Math.abs(center - middle) < Math.abs(centers.current[closest] - middle)) {
                closest = index;
            }
        });

        setActiveIndex(closest);
    };

    return (
        <View>
            <View style={styles.intro}>
                <Text style={styles.title}>Ofertas de dar água na boca</Text>
                <Text style={styles.description}>Combos crocantes, preços irresistíveis.</Text>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.carousel}
                onScroll={handleScroll}
                onScrollBeginDrag={() => setFrontIndex(null)}
                scrollEventThrottle={16}
            >
                {offers.map((offer, index) => {
                    const product = products.find((item) => item.id === offer.productId);
                    const inFront = frontIndex === index;

                    return (
                        <Pressable
                            key={offer.productId}
                            // enquanto o dedo (ou o mouse) está no card ele vem pra frente; ao soltar, abre o produto
                            onPress={() => onProductPress(product.id)}
                            onPressIn={() => setFrontIndex(index)}
                            onPressOut={() => setFrontIndex(null)}
                            onHoverIn={() => setFrontIndex(index)}
                            onHoverOut={() => setFrontIndex(null)}
                            onLayout={(event) => {
                                const { x, width: cardWidth } = event.nativeEvent.layout;
                                centers.current[index] = x + cardWidth / 2;
                            }}
                            style={[
                                { marginTop: offer.top, marginLeft: offer.overlap },
                                offer.featured ? styles.featured : styles.regular,
                                inFront && styles.inFront,
                            ]}
                        >
                            <ProductionCard
                                image={product.image}
                                title={offer.title || product.title}
                                description={offer.label}
                                price={product.price}
                                offer={offer}
                                rotate={inFront ? 0 : offer.rotate}
                                onPress={() => onProductPress(product.id)}
                            />
                        </Pressable>
                    );
                })}
            </ScrollView>

            <View style={styles.indicators}>
                {offers.map((offer, index) => (
                    <View
                        key={offer.productId}
                        style={[styles.dot, activeIndex === index && styles.dotActive]}
                    />
                ))}
            </View>
        </View>
    );
};
