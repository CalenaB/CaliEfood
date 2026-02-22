import { useLocation, useNavigate } from 'react-router-dom'
import * as S from './styles'

const OrderConfirmed = () => {
const navigate = useNavigate()
const location = useLocation()

const orderId = location.state?.orderId

return (
    <S.Container>
    <S.Sidebar>
        <h2>Pedido realizado</h2>

        <p>
        {orderId ? (
            <>
            <strong>Pedido #{orderId}</strong>
            <br />
            <br />
            Estamos preparando seu pedido e em breve ele chegará até você.
            </>
        ) : (
            <>
            Seu pedido foi finalizado com sucesso.
            <br />
            <br />
            Estamos preparando seu pedido e em breve ele chegará até você.
            </>
        )}
        </p>

        <p>Agradecemos a preferência!</p>

        <S.Button onClick={() => navigate('/')}>
        Concluir
        </S.Button>
    </S.Sidebar>
    </S.Container>
)
}

export default OrderConfirmed

