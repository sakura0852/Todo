import { InputeSwich ,Text,Button } from "./Button.style"
export const TaskTodo = (props) =>{
    return(
        <div key = {props.id}>
            <InputeSwich onClick={() => props.tooggleTask(props.id)} type={"checkbox"} defaultChecked = {props.status}></InputeSwich>
            <Text style={ props.status ? {textDecoration: "line-through"} : {textDecoration : "none"}}>{props.value}</Text>
             <Button onClick= {() => props.deleteTask(props.id) }>Убить</Button> 
        </div>
    )
}