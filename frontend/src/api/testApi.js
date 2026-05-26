import axios from 'axios'

const BASE_URL = 'http://localhost:8080'

export const getTestMessage = async () => {
    const response = await axios.get(`${BASE_URL}/api/test`)
    return response.data
}