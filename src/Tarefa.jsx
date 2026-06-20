import React from 'react'
import { useTasks } from './TaskContext.jsx'

function Tarefa({ tarefa }) {
    const { dispatch } = useTasks()

    function marcarConcluida() {
        dispatch({ type: 'ALTERNAR_CONCLUIDA', payload: tarefa.id })
    }

    function removerTarefa() {
        dispatch({ type: 'REMOVER_TAREFA', payload: tarefa.id })
    }

    return (
        <li>
        <input
            type="checkbox"
            checked={tarefa.concluida}
            onChange={marcarConcluida}
        />
        <span>{tarefa.texto}</span>
        <button onClick={removerTarefa}>Remover</button>
        </li>
    )
}

export default Tarefa