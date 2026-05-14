import { View, Text, Button, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { Carta } from '../models/Carta'
import { useContextJuego } from '../providers/ProviderJuego'
import ListaPartidas from '../components/ListaPartidas'

export default function Juego() {
    const { listaPartidas, agregarPartida } = useContextJuego();

    const [cartas, setCartas] = useState<Carta[]>([]);
    const [seleccionadas, setSeleccionadas] = useState<Carta[]>([]);
    const [jugando, setJugando] = useState(false);
    const [mensaje, setMensaje] = useState('');

    function iniciarJuego() {
        const valores = ['A', 'B', 'C', 'D', 'A', 'B', 'C', 'D'];
        const mezcladas = valores.sort(() => Math.random() - 0.5);
        const nuevasCartas: Carta[] = mezcladas.map((valor, index) => ({
            id: index,
            valor: valor,
            volteada: false
        }));
        setCartas(nuevasCartas);
        setSeleccionadas([]);
        setMensaje('');
        setJugando(true);
    }

    function tocarCarta(carta: Carta) {
    if (carta.volteada) return;
    if (seleccionadas.length >= 2) return;

    const actualizadas = cartas.map(c =>
        c.id === carta.id ? { ...c, volteada: true } : c
    );
    setCartas(actualizadas);

    const nuevaSeleccion = [...seleccionadas, carta];
    setSeleccionadas(nuevaSeleccion);

    if (nuevaSeleccion.length === 2) {
        const [primera, segunda] = nuevaSeleccion;

        
        setTimeout(() => {
            if (primera.valor === segunda.valor) {
                setMensaje('¡Ganaste el juego!');
                agregarPartida({ id: listaPartidas.length + 1, resultado: 'Ganó' });
            } else {
                setMensaje('Las cartas no son iguales');
                agregarPartida({ id: listaPartidas.length + 1, resultado: 'Perdió' });
            }
            setJugando(false);
            setSeleccionadas([]);
        }, 1000);
    }
}

    return (
        <ScrollView contentContainerStyle={styles.contenedor}>
            <Text style={styles.titulo}>Juego de Memoria</Text>
            <Button title="Iniciar a jugar" onPress={iniciarJuego} />

            {jugando && (
                <View style={styles.gridCartas}>
                    {cartas.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.carta}
                            onPress={() => tocarCarta(item)}
                        >
                            <Text style={styles.textoCarta}>
                                {item.volteada ? item.valor : '?'}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {mensaje !== '' && <Text style={styles.mensaje}>{mensaje}</Text>}

            <ListaPartidas />
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        alignItems: 'center',
        paddingTop: 80,
        padding: 10
    },
    titulo: {
        fontSize: 20,
        marginBottom: 10
    },
    gridCartas: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: 20
    },
    carta: {
        width: 70,
        height: 70,
        backgroundColor: '#4a90d9',
        margin: 5,
        alignItems: 'center',
        justifyContent: 'center'
    },
    textoCarta: {
        color: '#fff',
        fontSize: 22
    },
    mensaje: {
        fontSize: 18,
        marginTop: 15
    }
});