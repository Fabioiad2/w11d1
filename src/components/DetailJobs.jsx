import { useParams } from "react-router"
import RowCard from "./RowCard"
import { useGetJobsByCompanyQuery } from "../redux/jobsapi"

const DetailJobs = () => {
    const params = useParams()
    const nameid = params.nameid
    const query = useGetJobsByCompanyQuery(nameid)
    const jobs = query.currentData ?? []

    return <>
        <h2>Offerte di {jobs[0]?.company_name ?? nameid}</h2>
        {query.isFetching && <p>Caricamento delle offerte…</p>}
        {query.isError && <p>Impossibile caricare le offerte.</p>}
        {query.isSuccess && !query.isFetching && jobs.length === 0 && <p>Nessuna offerta trovata.</p>}
        <RowCard jobs={jobs} />
    </>
}

export default DetailJobs
