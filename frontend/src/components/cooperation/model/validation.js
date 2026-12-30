export const validate = (formData) => {
    const errors = {}

    if (!formData.name || formData.name.trim().length < 2) {
        errors.name = "Укажите ваше имя"
    }
    if (!formData.email) {
        errors.email = "Укажите E-mail"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Введите корректный E-mail"
    }
    if (!formData.message || formData.message.trim().length < 2) {
        errors.message = "Расскажите о вашей идее"
    }
    if (!formData.agree) {
        errors.agree = 'Необходимо согласие с правилами обработки персональных данных'
    }
    return errors
}