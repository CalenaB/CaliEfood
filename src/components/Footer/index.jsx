import * as S from './styles'
import logo from '../../assets/logo.png'
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa'

const Footer = () => (
    <S.Footer>
    <S.Logo src={logo} alt="efood" />

    <S.Social>
        <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        >
        <FaInstagram />
        </a>

        <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        >
        <FaFacebookF />
        </a>

        <a
        href="https://twitter.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitter"
        >
        <FaTwitter />
        </a>
    </S.Social>

    <S.Text>
        A efood é uma plataforma para divulgação de estabelecimentos, a
        responsabilidade pela entrega, qualidade dos produtos é toda do
        estabelecimento contratado.
    </S.Text>
    </S.Footer>
)

export default Footer
