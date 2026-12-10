import { useState } from "react"
import { Image, Text, View } from "react-native"
import { styles } from "./styles"
import mapImage from "../../assets/images/MapaIlustracao.png"
import { CORNER_RADIUS } from "../CustomBottomTab/style"

// Mapa ilustrativo (não é uma localização real).
// No futuro, só este componente precisa mudar para um mapa interativo.
export const DeliveryMap = () => {
    const [area, setArea] = useState({ width: 0, height: 0 })

    // A ilustração tem 420 x 442 e os marcadores vão de y = 56 a y = 390.
    // Ela cobre a área, mas sem aumentar a ponto de os marcadores ficarem atrás
    // da legenda (os 52 primeiros pixels) ou da barra inferior (o fim da área)
    const scale = Math.min(
        Math.max(area.width / 420, area.height / 442),
        (area.height - 72 - CORNER_RADIUS) / 334,
        area.width / 330
    )
    const width = Math.ceil(420 * scale)
    const height = Math.ceil(442 * scale)
    // em telas baixas a imagem desce um pouco para o primeiro marcador aparecer
    const top = Math.max(0, Math.ceil(60 - 56 * scale))

    return (
        <View style={styles.container} onLayout={(event) => setArea(event.nativeEvent.layout)}>
            {scale > 0 && (
                <Image
                    source={mapImage}
                    style={[styles.map, { width, height, top, left: (area.width - width) / 2 }]}
                    accessibilityLabel="Mapa ilustrativo com o trajeto da entrega"
                />
            )}

            <View style={styles.legend}>
                <View style={styles.legendLeft}>
                    <View style={styles.dot} />
                    <Text style={styles.legendTitle}>Trajeto da entrega</Text>
                </View>
                <Text style={styles.legendNote}>Mapa ilustrativo</Text>
            </View>

            <View style={styles.routeLabel}>
                <Text style={styles.routeText}>Rota da entrega</Text>
            </View>
        </View>
    )
}
