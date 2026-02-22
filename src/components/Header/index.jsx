import * as S from './styles'
import logo from '../../assets/logo.png'

const Header = () => (
    <S.Container>
    <S.Content>
        <span>Restaurantes</span>

        <img src={logo} alt="efood" />

        <span>0 produto(s) no carrinho</span>
    </S.Content>
    </S.Container>
)

export default Header
