import { useParams } from "react-router"
import RowCard from "./RowCard"
import { useEffect, useState } from "react"
import { BASEURL } from "../config"

const DetailJobs = ()=>{
    const {nameid} = useParams()
    const [jobs, setJobs] = useState([])
    useEffect(()=>{
         const loadJobs = async()=>{
                    try{
                        const response = await fetch(`${BASEURL}?company_name=${nameid}`)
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
                loadJobs()
    },[])
    return <>
       <h2>
                    {`offerte di ${jobs[0]?.company_name}`}
                </h2>
        <RowCard  jobs={jobs}/>
    </>
}

export default DetailJobs