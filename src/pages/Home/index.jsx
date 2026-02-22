import Hero from '../../components/Hero'
import RestaurantCard from '../../components/RestaurantCard'
import Footer from '../../components/Footer'
import * as S from './styles'

import japonesaImg from '../../assets/japonesa.png'
import italianaImg from '../../assets/italiana.png'

const restaurants = [
    {
    id: 1,
    image: japonesaImg,
    title: 'Hioki Sushi',
    description: 'Peça já o melhor da culinária japonesa no conforto da sua casa!',
    tags: ['Destaque da semana', 'Japonesa'],
    rating: 4.9
    },
    {
    id: 2,
    image: italianaImg,
    title: 'La Dolce Vita Trattoria',
    description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você!',
    tags: ['Italiana'],
    rating: 4.6
    },
    {
    id: 3,
    image: italianaImg,
    title: 'La Dolce Vita Trattoria',
    description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você!',
    tags: ['Italiana'],
    rating: 4.6
    },
    {
    id: 4,
    image: italianaImg,
    title: 'La Dolce Vita Trattoria',
    description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você!',
    tags: ['Italiana'],
    rating: 4.6
    },
    {
    id: 5,
    image: italianaImg,
    title: 'La Dolce Vita Trattoria',
    description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você!',
    tags: ['Italiana'],
    rating: 4.6
    },
    {
    id: 6,
    image: italianaImg,
    title: 'La Dolce Vita Trattoria',
    description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você!',
    tags: ['Italiana'],
    rating: 4.6
    }
]

const Home = () => (
    <>
    <Hero />
    <S.List>
        {restaurants.map((item) => (
        <RestaurantCard key={item.id} {...item} />
        ))}
    </S.List>
    <Footer />
    </>
)

export default Home