import { View, Text } from 'react-native'
import React from 'react'
import { useContextJuego } from '../providers/ProviderJuego'
import { Partida } from '../models/Partida'

export default function ListaPartidas() {
    const { listaPartidas } = useContextJuego();
    return (
        <View>
            <Text>Listado de Partidas</Text>
            {listaPartidas.map((item: Partida) => (
                <Text key={item.id.toString()}>{item.id} - {item.resultado}</Text>
            ))}
        </View>
    )
}