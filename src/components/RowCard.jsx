import { Button, Card, Col, Row } from "react-bootstrap"
import { Link } from "react-router"
import { CiStar } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../favorites/favoritesSlice";
import { MdOutlineStar } from "react-icons/md";

const RowCard = ({ jobs }) => {
    const dispatch = useDispatch();
    const favorites = useSelector((state) => state.favorites); // lista di job preferiti

    return <Row className="g-3">
        {jobs && jobs.map(job => {
            const isFavorite = favorites.some((f) => f._id === job._id);
            return <Card key={job._id}>
             
                <Row>
                    <Col sm={12} md={6}>
                        <div className="d-flex align-items-center gap-2">
                            <Button variant="light" className="border-0" onClick={() => dispatch(toggleFavorite(job))}>
                                {isFavorite ?  <MdOutlineStar />  : <CiStar/>}
                            </Button>
                            <Link to={`/companyname/${job?.company_name}`} className="text-decoration-none">
                                <h4 className="mb-0">{job?.company_name}</h4>
                            </Link>
                        </div>
                    </Col>
                    <Col sm={12} md={6}>
                        <a href={job?.url}>
                            <h4>{job?.title}</h4>
                        </a>
                    </Col>
                </Row>
            </Card>
        })}
    </Row>
}

export default RowCard