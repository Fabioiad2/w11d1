import { useState } from "react"
import RowCard from "../components/RowCard"
import { Button, FormControl, Row } from "react-bootstrap"
import { useLazySearchJobsQuery } from "../redux/jobsapi"

const Home = () => {
    const [researchParams, setResearchParams] = useState("")
    const [searchJobs, query] = useLazySearchJobsQuery()
    const jobs = query.currentData ?? []
    const searchTerm = researchParams.trim()

    return <>
        <h2>Cerca un lavoro da remoto</h2>
        <Row className="justify-content-center">
            <FormControl
                placeholder="Cerca un'azienda"
                value={researchParams}
                onChange={(e) => setResearchParams(e.target.value)}
            />
            <Button className="my-3" disabled={!searchTerm} onClick={() => searchJobs(searchTerm)}>
                Cerca
            </Button>
        </Row>
        {query.isUninitialized && <h2>Seleziona un'azienda</h2>}
        {query.isFetching && <p>Ricerca in corso…</p>}
        {query.isError && <p>Impossibile completare la ricerca.</p>}
        {query.isSuccess && !query.isFetching && jobs.length === 0 && <h2>Nessuna azienda trovata</h2>}
        <RowCard jobs={jobs} />
    </>
}

export default Home
