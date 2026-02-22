import { useDispatch } from 'react-redux'
import { addItem } from '../../store/cartSlice'
import * as S from './styles'

const Modal = ({ isOpen, onClose, product }) => {
const dispatch = useDispatch()

if (!isOpen || !product) return null

const priceNumber =
    typeof product.preco === 'number'
    ? product.preco
    : Number(
        String(product.preco)
            .replace('R$', '')
            .replace(',', '.')
            .trim()
        )

const handleAddToCart = () => {
    dispatch(
    addItem({
        id: product.id,
        nome: product.nome,
        preco: priceNumber,
        foto: product.foto
    })
    )

    onClose()
}

return (
    <S.Overlay onClick={onClose}>
    <S.ModalContainer onClick={(e) => e.stopPropagation()}>
        <S.Close onClick={onClose}>×</S.Close>

        <S.Image src={product.foto} alt={product.nome} />

        <S.Content>
        <S.Title>{product.nome}</S.Title>

        <S.Description>{product.descricao}</S.Description>

        <S.Price>
            Por apenas R$ {priceNumber.toFixed(2).replace('.', ',')}
        </S.Price>

        <S.Button onClick={handleAddToCart}>
            Adicionar ao carrinho
        </S.Button>
        </S.Content>
    </S.ModalContainer>
    </S.Overlay>
)
}

export default Modal
