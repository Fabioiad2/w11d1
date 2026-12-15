import { useParams } from "react-router"
import { useGetPostIdQuery } from "../redux/postApi"
import { Card, CardBody } from "react-bootstrap"

const PostDetail = ()=>{
    const {postID} = useParams()
    const query = useGetPostIdQuery(postID)
    const post = query.data ?? []
    return <>
        <h1>Post {postID}</h1>
       <Card>
                <CardBody>
                    <h4>{post.title}</h4>
                    <p>{post.body}</p>
                </CardBody>
            </Card> 
    </>
}
export default PostDetail