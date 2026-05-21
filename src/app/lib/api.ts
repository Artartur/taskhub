import axios from "axios";
import { APIURL } from "../utils/constants";

const api = axios.create({
  baseURL: APIURL,
  withCredentials: true,
});

export default api;
