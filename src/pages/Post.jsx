import { Card, CardBody, Col, Row } from "react-bootstrap";
import { useGetPostQuery } from "../redux/postApi";
import { Link } from "react-router";

const Post = ()=>{
const query = useGetPostQuery()
const posts = query.data ?? []
    return <>
        <h1>Post</h1>
         <Row>
        {posts?.map(p=>{
           
            return <Col key={p.id} sm={12} md={4}>
            <Card>
                <CardBody>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                    <Link  to={`/post/${p.id}`}>Vai al dettaglio</Link>
                </CardBody>
            </Card> 
            </Col> 
        })}     
            </Row>
    </>
}
export default Post