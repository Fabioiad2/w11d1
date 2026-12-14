import { Button, Card, Col, Row } from "react-bootstrap"
import { addProduct } from "../Cart/cartSlice"
import { useDispatch, useSelector } from "react-redux"
import Cart from "../components/Cart"
import products from "../products"
const Prodotti = ()=>{
    const dispatch = useDispatch()
    
    return <>
        <h1>Prodotti</h1>
        <Row>
        {products.map(p=>{
            return <Col key={p.id} sm={12} md={4}>
            <Card>
                <h4>{p.name}</h4>
                <Button onClick={()=>dispatch(addProduct(p))}>Add to cart</Button>
            </Card>
            </Col>
        })}
        </Row>
    <Cart/>
    </>
}
export default Prodotti