import axios from 'axios';

const api=axios.create({
    baseURL: "https://api.freeapi.app"
})

export const getPosts=async()=>{
    return await api.get("/api/v1/public/cats/cat/random")
}