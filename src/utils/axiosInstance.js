import axios from 'axios'
import {BASE_URL} from './apiPaths.js'
// import { API_PATHS } from './apiPaths'
console.log("jdnsn")
const axiosInstance=axios.create({
    baseURL:BASE_URL,
    timeout:10000,
    headers:{
        "Content-Type":"application/json",
        Accept:"application/json"
    },
})


//axios Interceptors (think as middleware of Express for axios)

axiosInstance.interceptors.request.use(
    (config)=>{
        const accessToken=localStorage.getItem('token');
        if(accessToken){
            config.headers.Authorization=`Bearer ${accessToken}`
        }
        return config;
        
    },
    (error)=>{
        console.log('hello bro i am req in axiosInstance')
        console.log(config,'HELLO BRO')
        return Promise.reject(error);
    }
)

axiosInstance.interceptors.response.use(
    (response)=>{
        return response;
    },
    (error)=>{
        if(error.response){

            if(error.response.status===401){
                // window.location.href="/";
            }
            else if(error.response.status===500){
                console.log("Server Error Please Try Again Later");
            }
        }else if(error.code=="ECONNABORTED"){
            console.log("Request Timeout Please Try Again....",Math.random())
        }return Promise.reject(error)
    }
)
export default axiosInstance