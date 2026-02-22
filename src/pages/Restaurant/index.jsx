import { useState } from 'react'

import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Modal from '../../components/Modal'

import * as S from './styles'

import italianaImg from '../../assets/italiana.png'
import pizzaImg from '../../assets/pizza.png'

const Restaurant = () => {
const [isModalOpen, setIsModalOpen] = useState(false)
const [selectedProduct, setSelectedProduct] = useState(null)

const openModal = () => {
    setSelectedProduct({
    nome: 'Pizza Marguerita',
    descricao:
        'A clássica Marguerita: molho de tomate, muçarela derretida, manjericão fresco e um toque de azeite.',
    foto: pizzaImg,
      // 🔴 garantia: preço como número
    preco: Number(60.9)
    })

    setIsModalOpen(true)
}

const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
}

return (
    <>
    <Header />

      {/* ✅ transient prop correta */}
    <S.Hero $bgImage={italianaImg}>
        <S.HeroContent>
        <span>Italiana</span>
        <h2>La Dolce Vita Trattoria</h2>
        </S.HeroContent>
    </S.Hero>

    <S.Products>
        {Array(6)
        .fill(0)
        .map((_, index) => (
            <S.ProductCard key={index}>
            <img src={pizzaImg} alt="Pizza Marguerita" />
            <h4>Pizza Marguerita</h4>
            <p>
                A clássica Marguerita: molho de tomate, muçarela derretida,
                manjericão fresco e um toque de azeite.
            </p>
            <button onClick={openModal}>
                Adicionar ao carrinho
            </button>
            </S.ProductCard>
        ))}
    </S.Products>

    {isModalOpen && selectedProduct && (
        <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        product={selectedProduct}
        />
    )}

    <Footer />
    </>
)
}

export default Restaurant
