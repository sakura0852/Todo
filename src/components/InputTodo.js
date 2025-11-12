import { Inptd ,Button} from "./Button.style"
export const InputTodo = (props) => {
    return(
        <>
        <Inptd value={props.todo} onChange={(e)=> props.setTodo(e.target.value)}/>
        <Button onClick={()=>props.addTask()} >Жмакай</Button>
        </>
    )
}