import { useEffect, useState } from "react"
import RowCard from "../components/RowCard"
import { Button, FormControl } from "react-bootstrap"
import { BASEURL } from "../config"

const Home = ()=>{
    const [researchParams, setResearchParams] = useState('')
    const [jobs, setJobs] = useState([])

   
        const loadJobs = async()=>{
            try{
                const response = await fetch(`${BASEURL}?search=${researchParams}`)
                if(!response.ok){
                    throw new Error('Errore')
                }
                const data = await response.json()
                setJobs(data.data)
                console.log(data.data)
            }catch(err){
                console.error(err)
            }
        }
    

    return <>
    <FormControl onChange={(e)=> setResearchParams(e.target.value)}/>
        <Button onClick={loadJobs}>
            Cerca
        </Button>
        <RowCard jobs={jobs}/>
    </> 
}

export default Home