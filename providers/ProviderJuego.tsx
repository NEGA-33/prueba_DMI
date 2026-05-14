import { View } from 'react-native'
import React, { useState, useContext } from 'react'
import { contextJuego } from '../context/ContextJuego'
import { Partida } from '../models/Partida'
import { Vista } from '../models/Vista'

export default function ProviderJuego(props: Vista) {
    const [listaPartidas, setListaPartidas] = useState<Partida[]>([]);

    function agregarPartida(partida: Partida) {
        setListaPartidas([...listaPartidas, partida]);
    }

    return (
        <contextJuego.Provider value={{ listaPartidas, agregarPartida }}>
            {props.children}
        </contextJuego.Provider>
    )
}

export function useContextJuego() {
    return useContext(contextJuego);
}