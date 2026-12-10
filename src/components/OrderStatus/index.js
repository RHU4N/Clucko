import { useEffect, useState } from "react"
import { Text, View } from "react-native"
import { styles } from "./styles"
import { orderStatuses } from "../../data/orders"

// Card de acompanhamento: mensagem, contador e etapas do pedido
// compact: telas baixas (sobra mais espaço para o mapa)
// Quem usa passa key={order.id}, para o contador reiniciar se o pedido mudar
export const OrderStatus = ({ order, compact }) => {
    // guarda o horário de término: o contador não atrasa com o app em segundo plano
    const [estimatedEnd] = useState(
        () => order.estimatedEndsAt ?? Date.now() + order.estimatedSeconds * 1000
    )
    const [remainingSeconds, setRemainingSeconds] = useState(() =>
        Math.max(0, Math.ceil((estimatedEnd - Date.now()) / 1000))
    )

    useEffect(() => {
        const interval = setInterval(() => {
            const remaining = Math.max(0, Math.ceil((estimatedEnd - Date.now()) / 1000))
            setRemainingSeconds(remaining)

            if (remaining === 0) {
                clearInterval(interval)
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [estimatedEnd])

    const delivered = order.status === "delivered"
    // pedido entregue não tem mais contagem
    const shownSeconds = delivered ? 0 : remainingSeconds

    const minutes = Math.floor(shownSeconds / 60)
    const seconds = shownSeconds % 60
    const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`

    // -1 quando o status não existe: nenhuma etapa fica marcada
    const currentStep = orderStatuses.findIndex((status) => status.id === order.status)
    const progress = Math.max(0, currentStep) / (orderStatuses.length - 1)

    // o fim da estimativa não significa que o pedido foi entregue: só o status diz isso
    const expired = remainingSeconds === 0 && !delivered

    let message = orderStatuses[currentStep]?.message ?? "Status do pedido indisponível."
    let helper = delivered ? "Entrega concluída" : "Tempo estimado restante"

    if (expired) {
        helper = "Tempo estimado encerrado"
        if (order.status === "onTheWay") message = "Seu pedido deve chegar em breve!"
    }

    return (
        <View style={[styles.card, compact && styles.cardCompact]}>
            <Text style={styles.message} numberOfLines={1} adjustsFontSizeToFit>{message}</Text>
            <Text style={styles.helper}>{helper}</Text>
            <Text style={styles.timer}>{formattedTime}</Text>

            <View style={[styles.line, compact && styles.lineCompact]} />

            <Text style={styles.title}>Status do pedido</Text>

            <View style={[styles.steps, compact && styles.stepsCompact]}>
                {/* linha atrás das bolinhas: vai do centro da primeira ao centro da última */}
                <View style={styles.track}>
                    <View style={[styles.trackFill, { width: `${progress * 100}%` }]} />
                </View>

                {orderStatuses.map((status, index) => {
                    const done = index < currentStep
                    const current = index === currentStep

                    return (
                        <View key={status.id} style={styles.step}>
                            <View style={[styles.marker, (done || current) && styles.markerActive]}>
                                {done && <View style={styles.centerDone} />}
                                {current && <View style={styles.centerCurrent} />}
                            </View>
                            <Text style={[styles.stepText, current && styles.stepTextCurrent]}>
                                {status.title}
                            </Text>
                        </View>
                    )
                })}
            </View>
        </View>
    )
}
