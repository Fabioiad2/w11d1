import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { BASEURL } from "../config"

const apiJobs = createApi({
    reducerPath: "jobsApi",
    baseQuery: fetchBaseQuery({ baseUrl: BASEURL }),
    endpoints: (builder) => ({
        // buider chi è ?
        searchJobs: builder.query({
            // il parametri di query che indica ? che cambio con il value del params ?
            query: (search) => ({ url: "jobs", params: { search } }),
            // questo fa la chiamata ad basurl/jobs/search/
            // come fa a passare il value di search ?
            transformResponse: (response) => response.data,
            //  che fa  transformResponse ?
        }),
        getJobsByCompany: builder.query({
            query: (name) => ({ url: "jobs", params: { company_name: name } }),
            // qui baseurl/jobs/company:name/
            // come passa l'il companyname
            transformResponse: (response) => response.data,
        }),
    }),
})

// questi 2 import che sarebberò ?
export const { useLazySearchJobsQuery, useGetJobsByCompanyQuery } = apiJobs
export default apiJobs
