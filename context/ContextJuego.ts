import { createContext } from "react";
import { Partida } from "../models/Partida";

export const contextJuego = createContext({
    listaPartidas: [] as Partida[],
    agregarPartida: (partida: Partida) => {}
});