const API_BASE_URL = 'https://api-ebac.vercel.app/api/efood'
const RESTAURANTES_URL = `${API_BASE_URL}/restaurantes`

export const getRestaurants = async () => {
    const response = await fetch(RESTAURANTES_URL)
    return response.json()
}

export const checkout = async (payload) => {
    const response = await fetch(`${API_BASE_URL}/checkout`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
    })

    if (!response.ok) {
    throw new Error('Erro ao finalizar pedido')
    }

    return response.json()
}
