import { Pressable, Text, View } from "react-native"
import { styles } from "./styles"

// center: posição da bolinha (meio de cada um dos três terços da barra)
const levels = [
    { id: "mild", title: "Suave", center: 100 / 6 },
    { id: "medium", title: "Médio", center: 50 },
    { id: "hot", title: "Forte", center: 500 / 6 },
]

export const SpiceSelector = ({ level, onChange }) => {
    const { center } = levels.find((item) => item.id === level)

    return (
        <View>
            <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>Nível de picância</Text>
            <View style={styles.slider}>
                <View style={styles.track} />
                <View style={[styles.progress, { right: `${100 - center}%` }]} />

                {/* cada terço é um botão: tocar na barra ou no texto escolhe o nível */}
                {levels.map((item) => {
                    const selected = item.id === level

                    return (
                        <Pressable
                            key={item.id}
                            style={styles.option}
                            onPress={() => onChange(item.id)}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: selected }}
                            accessibilityLabel={`Picância ${item.title}`}
                        >
                            {selected && <View style={styles.thumb} />}
                            <Text style={[styles.label, selected && styles.labelSelected]}>
                                {item.title}
                            </Text>
                        </Pressable>
                    )
                })}
            </View>
        </View>
    )
}
