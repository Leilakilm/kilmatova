import {useCallback, useState} from "react";
import {useNavigate} from "react-router-dom";
import {INITIAL_FORM_DATA} from "./constants.js";
import {validate} from "./validation.js";
import {createCooperation} from "../../../api/users.jsx";

export const useCooperation = () => {
    const [formData, setFormData] = useState(INITIAL_FORM_DATA)
    const [errors, setErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    const [generalError, setGeneralError] = useState('')

    const [toast, setToast] = useState(null)
    const navigate = useNavigate()

    const handleSubmit = useCallback(async (e) => {
        e?.preventDefault()

        const newErrors = validate(formData)
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setErrors({})
        setIsLoading(true)
        setGeneralError('')

        try{
            const data = await createCooperation(formData)
            if (data.errors) {
                setErrors(data.errors)
                return
            }
            setToast('Ваша заявка успешно отправлена')
            setFormData(INITIAL_FORM_DATA)
            setTimeout(() => setToast(null), 5000)
        } catch (err) {
            setErrors({ general: err.message || "Ошибка отправки" })
        } finally {
            setIsLoading(false)
        }
    }, [formData, navigate])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        setErrors(prev => ({ ...prev, [name]: undefined }))
    };

    return {formData, errors, isLoading, generalError, toast, setToast, handleSubmit, handleChange}
}