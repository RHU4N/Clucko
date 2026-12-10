import { Image, Modal, Pressable, ScrollView, Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { sodas } from "../../data/sides"

// Lista de sabores que sobe do rodapé
export const SodaModal = ({ visible, selectedId, onSelect, onClose }) => {
    // o Modal fica fora da SafeArea do App, por isso o espaço do rodapé é somado aqui
    const { bottom } = useSafeAreaInsets()

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <View style={styles.overlay}>
                {/* tocar fora fecha */}
                <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Fechar" />
                <View style={[styles.sheet, { paddingBottom: 16 + bottom }]}>
                    <Text style={styles.title}>Escolha o refrigerante</Text>
                    <ScrollView>
                        {sodas.map((soda) => {
                            const selected = soda.id === selectedId

                            return (
                                <Pressable
                                    key={soda.id}
                                    style={[styles.option, selected && styles.optionSelected]}
                                    onPress={() => onSelect(soda.id)}
                                    accessibilityRole="radio"
                                    accessibilityState={{ checked: selected }}
                                >
                                    <Image source={soda.image} style={styles.image} resizeMode="contain" />
                                    <Text style={styles.name}>{soda.title}</Text>
                                    {selected && (
                                        <Feather name="check" size={20} color={colors.colorDeepRose} />
                                    )}
                                </Pressable>
                            )
                        })}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    )
}
