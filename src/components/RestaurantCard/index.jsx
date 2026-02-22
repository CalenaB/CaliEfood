import * as S from './styles'

const RestaurantCard = ({ id, image, title, description, tags, rating }) => {
    return (
    <S.Card>
        <S.ImageWrapper>
        <img src={image} alt={title} />

        <S.TagsOverlay>
            {tags?.map((tag) => {
            const isFeatured = tag.trim().toLowerCase() === 'destaque da semana'
            return (
                <S.Tag key={tag} variant={isFeatured ? 'featured' : 'category'}>
                {tag}
                </S.Tag>
            )
            })}
        </S.TagsOverlay>
        </S.ImageWrapper>

        <S.Content>
        <S.HeaderRow>
            <S.Title>{title}</S.Title>

            <S.RatingBox aria-label={`Nota ${rating}`}>
            <span>{rating}</span>
            <S.StarIcon />
            </S.RatingBox>
        </S.HeaderRow>

        <S.Description>{description}</S.Description>

        <S.SaibaMaisButton href={`/restaurant/${id}`}>
            Saiba mais
        </S.SaibaMaisButton>
        </S.Content>
    </S.Card>
    )
}

export default RestaurantCard