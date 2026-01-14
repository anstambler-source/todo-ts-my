import './App.css'
import {useCallback, useState} from "react";
import Task from "./components/Task.tsx";

interface TaskType {
    id: number;
    text: string;
}

const App = () => {
    const [tasks, setTasks] = useState<TaskType[]>([]);

    console.log('App rendered')

    const deleteTask = useCallback((id: number) => {
        setTasks(prev => prev.filter(t => t.id !== id))
    }, [])

    const editTask = useCallback((id: number, text: string) => {
        setTasks(prev => prev.map(t => t.id === id ? {...t, text} : t))
    }, [])

    const addTask = () => {
        setTasks(prev => [
            ...prev,
            {id: Date.now(), text: 'New task'}
        ])
    }

    return (
        <div className={'field'}>
            <button onClick={addTask} className={'btn new'}>Add task</button>
            {tasks.map((t) =>
                <Task
                    key={t.id}
                    id={t.id}
                    text={t.text}
                    remove={deleteTask}
                    edit={editTask}
                />)}
        </div>
    )
}

export default App
