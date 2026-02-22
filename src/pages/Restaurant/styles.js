import styled from 'styled-components'

export const Container = styled.div`
background-color: ${({ theme }) => theme.colors.bg};
min-height: 100vh;
`

export const Hero = styled.div`
width: 100%;
height: 280px;
background-image: url(${({ $bgImage }) => $bgImage});
background-size: cover;
background-position: center;
position: relative;

&::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.6);
}
`

export const HeroContent = styled.div`
position: relative;
z-index: 1;
height: 100%;
max-width: 1024px;
margin: 0 auto;
padding: 32px;

display: flex;
flex-direction: column;
justify-content: flex-end;

span {
    font-size: 18px;
    font-weight: 100;
    color: #fff;
}

h2 {
    font-size: 32px;
    font-weight: 900;
    color: #fff;
    margin-top: 8px;
}
`

export const Products = styled.div`
max-width: 1024px;
margin: 56px auto;
padding: 0 32px;

display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 32px;
`

export const ProductCard = styled.div`
background-color: #fff;
padding: 8px;
display: flex;
flex-direction: column;

img {
    width: 100%;
    height: 167px;
    object-fit: cover;
}

h4 {
    font-size: 16px;
    font-weight: 700;
    margin: 8px 0;
    color: ${({ theme }) => theme.colors.primary};
}

p {
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 8px;
    color: #333;
    flex: 1;
}

button {
    background-color: ${({ theme }) => theme.colors.primary};
    color: #fff;
    border: none;
    padding: 8px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;

    &:hover {
    opacity: 0.9;
    }
}
`

