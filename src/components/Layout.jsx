import { Container } from "react-bootstrap"
import { Outlet } from "react-router"
import NavigationBar from "./NavigationBar"

const Layout = ()=>{
    return <>
        <NavigationBar />
        <Container>
             <Outlet/>
        </Container>
    </>
}

export default Layout