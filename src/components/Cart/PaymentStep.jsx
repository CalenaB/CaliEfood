import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { finishOrder, backToCart } from '../../store/cartSlice'
import * as S from './styles'

const PaymentStep = () => {
const dispatch = useDispatch()
const navigate = useNavigate()

const total = useSelector((state) =>
    state.cart.items.reduce((acc, item) => acc + item.preco, 0)
)

const handleFinish = () => {
    const fakeOrderId = Math.floor(Math.random() * 100000)

    dispatch(finishOrder())

    navigate('/order-confirmed', {
    state: { orderId: fakeOrderId }
    })
}

return (
    <>
    <h2>Pagamento</h2>

    <p>
        Valor a pagar <strong>R$ {total.toFixed(2)}</strong>
    </p>

    <label>Nome no cartão</label>
    <input type="text" />

    <label>Número do cartão</label>
    <input type="text" />

    <S.Row>
        <div>
        <label>Mês de vencimento</label>
        <input type="text" />
        </div>

        <div>
        <label>Ano de vencimento</label>
        <input type="text" />
        </div>
    </S.Row>

    <label>CVV</label>
    <input type="text" />

    <S.Button onClick={handleFinish}>
        Finalizar pedido
    </S.Button>

    <S.ButtonSecondary onClick={() => dispatch(backToCart())}>
        Voltar para o carrinho
    </S.ButtonSecondary>
    </>
)
}

export default PaymentStep
