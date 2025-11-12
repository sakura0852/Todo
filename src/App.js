
import { useState } from "react";
import { InputTodo } from "./components/InputTodo";
import { TaskTodo } from "./components/TaskTodo";
import { Title ,Conteiner , InputeSwich , Inptd ,Br} from "./components/Button.style";


function App() {
  const[todo,setTodo] =  useState('')
  const[tasks,setTask] =  useState([])



  const addTask = () => {
      const TaskTodo = {
        id : Math.random(), //хз
        value : todo,// значкние
        status : false,//лол статус
      }
    let newTask = [TaskTodo,...tasks]
    setTask(newTask)
    setTodo(" ")
  }
    const deleteTask = (id) => {
      let del = tasks.filter(e => e.id !== id)
      setTask(del)
  }
    const tooggleTask = (id) => {
      let tooggle = tasks.map(e => e.id === id ? {...e, status : !e.status } : {...e} )
      setTask(tooggle)
    
  }

  const taskTodoList = tasks.map(e => <TaskTodo id = {e.id} value = {e.value} status = { e.status} deleteTask = {deleteTask} tooggleTask ={tooggleTask}/>)
  return (
    <div className="App">
       <Title>To do Listik</Title>
       <Conteiner >
              <InputTodo addTask = {addTask} todo = {todo} setTodo = {setTodo} ></InputTodo>
       </Conteiner>
       <Br></Br>
        {taskTodoList}
        
        
    </div>
    
  );
}

export default App;
