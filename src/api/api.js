import axios from "axios";

const URL = "https://api.themoviedb.org/3";
const API_KEY = "b42391ff3385d71456f23247da9610f2";


 const endpoints = {
    originals: "/discover/tv",
    trending: "/trending/all/week",
    now_playing: "/movie/now_playing",
    popular: "/movie/popular",
    top_rated: "/movie/top_rated",
    upcoming: "/movie/upcoming",

 };

export const fetchData = (param) => {
    console.log ("param =", param);
    console.log ("endpoint =", endpoints[param]);

    return axios.get(`${URL}${endpoints[param]}?api_key=${API_KEY}`);
}