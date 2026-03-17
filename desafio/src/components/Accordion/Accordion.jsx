import { useState} from 'react';
import './Accordion.css'

function AccordionItem ({pergunta, resposta}) {
    const [perguntas, setperguntas] = useState(false);

    return (
        <div className='accordion-item'>
            <div className='accordion-header' onClick={() => setperguntas(!perguntas)}>
                <h3>{pergunta}</h3>
                <span className='icon'>{perguntas ? '🔻' : '▶'}</span>
            </div>
            {perguntas && <p className='accodion-content slide-down'>{resposta}</p>}
        </div>
    )
}

function Accordion() {
    return (
        <div className='app-container'>
            <div className='accordion-card'>
                <h2 className='title'> Perguntas Frequentes!</h2>
                <p className='subtitle'>Clique nas perguntas para revelar suas perguntas frequentes.</p>

                <div className='accordion-list'>
                    <AccordionItem
                    pergunta="O que é React?"
                    resposta= "O React (ou React.js) é uma biblioteca JavaScript de código aberto focada na criação de interfaces de usuário (UI) para aplicações web e,através do React Native, também para dispositivos móveis. Criado pelo Facebook (atual Meta) em 2013, ele se tornou uma das ferramentas mais populares no desenvolvimento front-end por permitir a construção de sites dinâmicos e de alta performance."
                    />
                    <AccordionItem
                    pergunta="Para que serve o useState?"
                    resposta="O useState é um Hook do React que serve para criar e gerenciar estado dentro de um componente. Em termos simples, ele permite que o seu componente lembre de informações (como o texto de um campo de busca ou o valor de um contador) e, o mais importante, atualize a tela automaticamente sempre que essas informações mudarem."
                    />
                    <AccordionItem
                    pergunta="O que são eventos em interfaces?"
                    resposta="Eventos em interfaces são ações ou ocorrências detectadas pelo sistema — como um clique de mouse, o pressionar de uma tecla ou o carregamento de uma página — que permitem ao código reagir à interação do usuário. No React, eles funcionam como gatilhos vinculados a funções, garantindo que o site responda em tempo real a cada movimento, transformando uma página estática em uma aplicação interativa e dinâmica."
                />
                    </div>
            </div>
        </div>
    )
}

export default Accordion