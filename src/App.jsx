import React from 'react'
import { TaskProvider } from './TaskContext.jsx'
import ListaDeTarefas from './ListaDeTarefas.jsx'

function App() {
  return (
    <TaskProvider>
      <div>
        <h1>Gerenciador de Tarefas</h1>
        <ListaDeTarefas />
      </div>
    </TaskProvider>
  )
}

export default App