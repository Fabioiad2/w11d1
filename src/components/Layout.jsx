import { Container } from "react-bootstrap"
import { Outlet } from "react-router"

const Layout = ()=>{
    return <>
        <h1>nav</h1>
        <Container>
             <Outlet/>
        </Container>
    </>
}

export default Layout