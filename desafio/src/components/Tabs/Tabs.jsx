import { useState } from "react"; 
import './Tabs.css'

function Tabs () {
    const [abaAtiva, setAbaAtiva] = useState("games"); 

    return (
        <div className="tabs-card">
            <h2 className="title">Sistema de Abas (GeekHub)</h2>

            <div className="tabs-header">
                <button
                    className={abaAtiva === "games" ? "active" : ""}
                    onClick={() => setAbaAtiva("games")}
                >
                    Games
                </button>
                <button
                    className={abaAtiva === "config" ? "active" : ""}
                    onClick={() => setAbaAtiva("config")} 
                >
                    Tecnologia
                </button>
                <button 
                    className={abaAtiva === "sobre" ? "active" : ""}
                    onClick={() => setAbaAtiva("sobre")} 
                >
                    Programação
                </button>
            </div>

            <div className="conteudo">
                {abaAtiva === "games" && (
                    <div>
                        <h3>Lista de Jogos Favoritos </h3>
                        <ul>
                            <li>League of Legends</li>
                            <li>Sillent Hill</li>
                            <li>Valorant</li>
                            <li>Fortinite</li>
                        </ul>
                    </div>
                )}
                {abaAtiva === "config" && (
                    <div>
                        <h3>Curiosidades sobre Tecnologia</h3>
                        <p>O mundo da tecnologia é uma mistura fascinante de acasos e evolução acelerada. 
                            Tudo começou com nomes curiosos: o Firefox, que na verdade estampa um panda-vermelho e não uma raposa, 
                            e o Bluetooth, batizado em homenagem a um rei viking que unificou tribos, 
                            assim como a tecnologia unifica dispositivos. Até o termo "Spam" tem origem inusitada, 
                            vindo de uma marca de carne enlatada satirizada pelo grupo de comédia Monty Python.</p>
                    </div>
                )}
                {abaAtiva === "sobre" && (
                    <div>
                        <h3>Linguagens de Programação</h3>
                        <ul>
                            <li>JavaScript</li>
                            <li>Python</li>
                            <li>C++</li>
                            <li>Rust</li>
                            <li>HTML</li>
                            <li>CSS</li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}
export default Tabs
