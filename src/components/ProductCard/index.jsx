import * as S from './styles'

const ProductCard = ({ image, title, description }) => (
    <S.Card>
    <S.Image src={image} alt={title} />

    <S.Content>
        <h3>{title}</h3>
        <p>{description}</p>
        <button>Adicionar ao carrinho</button>
    </S.Content>
    </S.Card>
)

export default ProductCard
