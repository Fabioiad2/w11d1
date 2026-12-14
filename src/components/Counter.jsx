import { Button, Row } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { increment, reset } from "../Counter/CounterSlice"

const Counter = ()=>{
    const counter = useSelector(state=> state.counter)
    const dispatch = useDispatch()
    return <>
    <Row>
    <Button  onClick={()=>dispatch(increment())} className="w-25 my-5">increment</Button>
    <Button className="w-25 my-5">Decrement</Button>
    <Button onClick={()=>dispatch(reset())} className="w-25 my-5">Reset</Button>
    <Button className="w-25 my-5">Count:{counter}</Button>
   
    </Row>
    </> 
}
export default Counter