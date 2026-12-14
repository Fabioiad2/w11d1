import { useEffect, useState } from "react"
import RowCard from "../components/RowCard"
import { Button, Col, FormControl, Row } from "react-bootstrap"
import { BASEURL } from "../config"
import Counter from "../components/Counter"

const Home = () => {
    const [researchParams, setResearchParams] = useState(null)
    const [jobs, setJobs] = useState([])


    const loadJobs = async () => {
        try {
            const response = await fetch(`${BASEURL}?search=${researchParams}`)
            if (!response.ok) {
                throw new Error('Errore')
            }
            const data = await response.json()
            setJobs(data.data)
            console.log(data.data)
        } catch (err) {
            console.error(err)
        }
    }


    return <>
        <h2>Cerca un lavoro da remoto</h2>
        <Counter/>
        <Row className="justify-content-center">
            <FormControl placeholder="Cerca un'azienda" onChange={(e) => setResearchParams(e.target.value)} />
            <Button className="my-3" onClick={loadJobs}>
                Cerca
            </Button>
        </Row>
        {!researchParams && <h2>Seleziona un'azienda</h2>}
        {researchParams && jobs.length <=0 && <h2>Nessuna azienda trovata</h2>}
        <RowCard jobs={jobs} />
    </>
}

export default Home