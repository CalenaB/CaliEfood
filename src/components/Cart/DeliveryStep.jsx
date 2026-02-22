import { useDispatch } from 'react-redux'
import { useState } from 'react'
import {
setDeliveryInfo,
goToPayment,
backToCart
} from '../../store/cartSlice'
import * as S from './styles'

const DeliveryStep = () => {
const dispatch = useDispatch()

const [form, setForm] = useState({
    receiver: '',
    address: '',
    city: '',
    zipCode: '',
    number: '',
    complement: ''
})

const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
}

const handleSubmit = () => {
    dispatch(setDeliveryInfo(form))
    dispatch(goToPayment()) // 🔑 AGORA FUNCIONA
}

return (
    <>
    <h2>Entrega</h2>

    <label>Quem irá receber</label>
    <input name="receiver" value={form.receiver} onChange={handleChange} />

    <label>Endereço</label>
    <input name="address" value={form.address} onChange={handleChange} />

    <label>Cidade</label>
    <input name="city" value={form.city} onChange={handleChange} />

    <S.Row>
        <div>
        <label>CEP</label>
        <input name="zipCode" value={form.zipCode} onChange={handleChange} />
        </div>

        <div>
        <label>Número</label>
        <input name="number" value={form.number} onChange={handleChange} />
        </div>
    </S.Row>

    <label>Complemento (opcional)</label>
    <input
        name="complement"
        value={form.complement}
        onChange={handleChange}
    />

    <S.Button onClick={handleSubmit}>
        Continuar com o pagamento
    </S.Button>

    <S.ButtonSecondary onClick={() => dispatch(backToCart())}>
        Voltar para o carrinho
    </S.ButtonSecondary>
    </>
)
}

export default DeliveryStep
