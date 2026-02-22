import { useDispatch, useSelector } from 'react-redux'
import { closeCart } from '../../store/cartSlice'

import CartStep from './CartStep'
import DeliveryStep from './DeliveryStep'
import PaymentStep from './PaymentStep'

import * as S from './styles'

const Cart = () => {
const dispatch = useDispatch()
const { isOpen, step } = useSelector(state => state.cart)

if (!isOpen) return null

return (
    <S.CartContainer>
    <S.Overlay onClick={() => dispatch(closeCart())} />

    <S.Sidebar>
        {step === 'cart' && <CartStep />}
        {step === 'delivery' && <DeliveryStep />}
        {step === 'payment' && <PaymentStep />}
    </S.Sidebar>
    </S.CartContainer>
)
}

export default Cart
