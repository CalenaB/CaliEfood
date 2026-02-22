import * as S from './styles'
import logo from '../../assets/logo.png'

const Hero = () => (
    <S.Hero>
    <S.Container>
        <S.Logo src={logo} alt="efood" />
        <S.Title>
        <S.TitleLine>Viva experiências gastronômicas</S.TitleLine>
        <S.TitleLine>no conforto da sua casa</S.TitleLine>
        </S.Title>
    </S.Container>
    </S.Hero>
)

export default Hero