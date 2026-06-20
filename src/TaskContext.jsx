import React, { createContext, useContext, useReducer } from "react";

const estadoInicial = {
    tarefas: [],
    filtro: 'TODAS',
}

function tarefasReducer(estado, action) {
    switch (action.type) {
        case 'ADICIONAR_TAREFA': {
            const novaTarefa = {
                id: crypto.randomUUID(),
                texto: action.payload,
                concluida: false,
            }
            return{
                ...estado,
                tarefas: [...estado.tarefas, novaTarefa],
            }
        }

        case 'ALTERNAR_CONCLUIDA': {
            return {
                ...estado,
                tarefas: estado.tarefas.map((tarefa) =>
                    tarefa.id === action.payload? {...tarefa, concluida: !tarefa.concluida }
                    : tarefa
                ),
            }
        }

        case 'REMOVER_TAREFA' : {
            return {
                ...estado,
                tarefas: estado.tarefas.filter((tarefa) => tarefa.id !== action.payload),
            }
        }

        case 'DEFINIR_FILTRO': {
            return {
                ...estado,
                filtro: action.payload,
            }
        }

        default:
            return estado
    }
}

const TaskContext = createContext(undefined)

export function TaskProvider({ children }) {
    const [estado, dispatch] = useReducer(tarefasReducer, estadoInicial)

    return (
        <TaskContext.Provider value={{ estado, dispatch}}>
            {children}
        </TaskContext.Provider>
    )
}

export function useTasks() {
    return useContext(TaskContext)
}



