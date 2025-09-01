"use client";
import { useState } from "react";

export default function Home() { // ✅ componente React
    const [texto, setTexto] = useState("");

    const addLetra = (letra) => setTexto(texto + letra);
    const apagar = () => setTexto(texto.slice(0, -1));
    const limpar = () => setTexto("");
    const addEspaco = () => setTexto(texto + " ");

    return (
        <div>
            <h1>Máquina de Escrever</h1>
            <textarea value={texto} readOnly rows={5} cols={40} />
            <div id="tudo">
                <div id="teclado">
                    <div id="letras">
                        {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map(l => (
                            <button key={l} onClick={() => addLetra(l)}>{l}</button>
                        ))}
                    </div>
                    <div id="letras">
                        {["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ç"].map(l => (
                            <button key={l} onClick={() => addLetra(l)}>{l}</button>
                        ))}
                    </div>
                    <div id="letras">
                        {["Z", "X", "C", "V", "B", "N", "M"].map(l => (
                            <button key={l} onClick={() => addLetra(l)}>{l}</button>
                        ))}
                    </div>
                </div>
                <div id="botoes">
                    <button onClick={limpar} id="clear">Clear</button>
                    <button onClick={addEspaco} id="space">Space</button>
                    <button onClick={apagar} id="backspace">&#9003;</button>
                </div>
            </div>
        </div>
    )
}
