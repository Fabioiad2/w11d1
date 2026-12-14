import { Button, Card, Col } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { addProduct, removeFromCart } from "../Cart/cartSlice"

const Cart = ()=>{
    const cart = useSelector(state=> state.cart)
    const dispatch = useDispatch()
    return <>
        <h2>Carrello</h2>
          <p>carrello: {cart.length}</p>
            {cart.length <= 0 && <h2>Il tuo carrello è vuoto</h2>}
           {cart.map(p=>{
            return <Col key={p.id} sm={12} md={4}>
            <Card>
                <h4>{p.name}</h4>
                <Button onClick={()=>dispatch(removeFromCart(p.id))}>remove from cart</Button>
            </Card>
            </Col>
        })}
    </>
}

export default Cart