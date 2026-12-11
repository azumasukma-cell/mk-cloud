
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "https://mk-cloud-production-347439bf.up.railway.app"
});

export default api;
