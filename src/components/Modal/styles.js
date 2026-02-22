import styled from 'styled-components'

export const Overlay = styled.div`
position: fixed;
inset: 0;
background-color: rgba(0, 0, 0, 0.8);
display: flex;
align-items: center;
justify-content: center;
z-index: 1000;
`

export const ModalContainer = styled.div`
background-color: #fff;
width: 920px;
max-width: 90%;
display: flex;
gap: 24px;
padding: 24px;
position: relative;
`

export const Close = styled.button`
position: absolute;
top: 8px;
right: 8px;
background: none;
border: none;
font-size: 24px;
cursor: pointer;
`

export const Image = styled.img`
width: 280px;
height: auto;
object-fit: cover;
`

export const Content = styled.div`
display: flex;
flex-direction: column;
`

export const Title = styled.h3`
font-size: 18px;
margin-bottom: 8px;
`

export const Description = styled.p`
font-size: 14px;
line-height: 22px;
margin-bottom: 16px;
`

export const Price = styled.span`
font-size: 16px;
font-weight: bold;
margin-bottom: 16px;
`

export const Button = styled.button`
background-color: #e66767;
color: #fff;
border: none;
padding: 8px;
font-weight: bold;
cursor: pointer;
`
