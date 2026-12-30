import {BASE_URL, ENDPOINTS} from "../constants/api.js";
import {HEADERS} from "../constants/headers.js";
export const initCsrf = async () => {
    await fetch(`${BASE_URL}${ENDPOINTS.AUTH.CSRF}`, {
        credentials: 'include',
        headers: {'Accept': 'application/json'}
    });
}
export const createCooperation = async (formData) => {
    const response = await fetch(`${BASE_URL}${ENDPOINTS.COOPERATION}`,{
        method: 'POST',
        headers: HEADERS.JSON,
        credentials: 'include',
        body: JSON.stringify(formData)
    })
    return response.json()
}