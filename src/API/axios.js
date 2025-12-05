import axios from "axios";
const axiosInstance = axios.create({
    baseURL: "https://us-central1-clone-dd029.cloudfunctions.net/api"
    // The API (cloud function) URL
});
export default axiosInstance;