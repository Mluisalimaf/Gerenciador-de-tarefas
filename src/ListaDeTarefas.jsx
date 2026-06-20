import React, { useState } from 'react'
import { useTasks } from './TaskContext.jsx'
import Tarefa from './Tarefa.jsx'

function ListaDeTarefas() {
  const { estado, dispatch } = useTasks()
  const [textoInput, setTextoInput] = useState('')

  function adicionarTarefa(evento) {
    evento.preventDefault()

    if (textoInput === '') {
      return
    }

    dispatch({ type: 'ADICIONAR_TAREFA', payload: textoInput })
    setTextoInput('')
  }

  function mudarFiltro(novoFiltro) {
    dispatch({ type: 'DEFINIR_FILTRO', payload: novoFiltro })
  }

  let tarefasFiltradas = estado.tarefas

  if (estado.filtro === 'CONCLUIDAS') {
    tarefasFiltradas = estado.tarefas.filter((tarefa) => tarefa.concluida === true)
  }

  if (estado.filtro === 'PENDENTES') {
    tarefasFiltradas = estado.tarefas.filter((tarefa) => tarefa.concluida === false)
  }

  return (
    <div>
      <form onSubmit={adicionarTarefa}>
        <input
          type="text"
          value={textoInput}
          onChange={(evento) => setTextoInput(evento.target.value)}
          placeholder="Digite uma tarefa..."
        />
        <button type="submit">Adicionar</button>
      </form>

      <div>
        <button onClick={() => mudarFiltro('TODAS')}>Todas</button>
        <button onClick={() => mudarFiltro('CONCLUIDAS')}>Concluídas</button>
        <button onClick={() => mudarFiltro('PENDENTES')}>Pendentes</button>
      </div>

      <ul>
        {tarefasFiltradas.map((tarefa) => (
          <Tarefa key={tarefa.id} tarefa={tarefa} />
        ))}
      </ul>
    </div>
  )
}

export default ListaDeTarefas