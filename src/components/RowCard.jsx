import { Card, Col, Row } from "react-bootstrap"
import { Link } from "react-router"
import { CiStar } from "react-icons/ci";

const RowCard = ({ jobs }) => {
    return <>
        {jobs && jobs.map(job => {
            return <Card key={job._id}>
                <Row>
                    <Col sm={12} md={6}>
                        <Row>
                            <CiStar />
                            <Link to={`/companyname/${job.company_name}`}>
                                <h4>{job?.company_name}</h4>
                            </Link>
                        </Row>
                    </Col>
                    <Col sm={12} md={6}>
                        <a href={job.url}>
                            <h4>{job?.title}</h4>
                        </a>
                    </Col>
                </Row>
            </Card>
        })}
    </>
}

export default RowCard