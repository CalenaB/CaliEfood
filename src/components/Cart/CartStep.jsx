import { useDispatch, useSelector } from 'react-redux'
import { removeItem, goToDelivery } from '../../store/cartSlice'
import * as S from './styles'

const CartStep = () => {
const dispatch = useDispatch()
const items = useSelector(state => state.cart.items)

const total = items.reduce((acc, item) => acc + item.preco, 0)

return (
    <>
    {items.length === 0 ? (
        <p>Seu carrinho está vazio</p>
    ) : (
        items.map(item => (
        <S.Item key={item.id}>
            <img src={item.foto} alt={item.nome} />

            <div>
            <h3>{item.nome}</h3>
            <span>R$ {item.preco.toFixed(2)}</span>
            </div>

            <button
            type="button"
            onClick={() => dispatch(removeItem(item.id))}
            >
            remover
            </button>
        </S.Item>
        ))
    )}

    <S.Total>
        <span>Valor total</span>
        <span>R$ {total.toFixed(2)}</span>
    </S.Total>

    <S.Button
        type="button"
        disabled={items.length === 0}
        onClick={() => dispatch(goToDelivery())}
    >
        Continuar com a entrega
    </S.Button>
    </>
)
}

export default CartStep
