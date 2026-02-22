import styled from 'styled-components'

export const CartContainer = styled.div`
position: fixed;
inset: 0;
z-index: 1000;
display: flex;
justify-content: flex-end;
`

export const Overlay = styled.div`
position: absolute;
inset: 0;
background-color: rgba(0, 0, 0, 0.7);
`

export const Sidebar = styled.aside`
position: relative;
width: 360px;
max-width: 100%;
height: 100%;
background-color: ${({ theme }) => theme.colors.primary};
padding: 32px 16px;
display: flex;
flex-direction: column;
overflow-y: auto;
color: ${({ theme }) => theme.colors.white};

h2 {
    font-size: 18px;
    margin-bottom: 16px;
    font-weight: bold;
}

label {
    display: block;
    font-size: 14px;
    margin-bottom: 4px;
}

input {
    width: 100%;
    height: 32px;
    padding: 8px;
    border: none;
    margin-bottom: 12px;
    font-size: 14px;
    color: #000;
}
`

export const Item = styled.div`
display: flex;
gap: 8px;
background-color: ${({ theme }) => theme.colors.secondary};
padding: 8px;
margin-bottom: 16px;
position: relative;

img {
    width: 80px;
    height: 80px;
    object-fit: cover;
}

h3 {
    font-size: 14px;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.colors.text};
}

span {
    font-size: 14px;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.text};
}

button {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
    font-size: 12px;
}
`

export const Total = styled.p`
margin-top: auto;
font-size: 14px;
font-weight: bold;
display: flex;
justify-content: space-between;
margin-bottom: 16px;
`

export const Button = styled.button`
width: 100%;
height: 40px;
background-color: ${({ theme }) => theme.colors.secondary};
color: ${({ theme }) => theme.colors.primary};
border: none;
font-size: 14px;
font-weight: bold;
cursor: pointer;
margin-bottom: 8px;

&:hover {
    opacity: 0.9;
}
`

export const Row = styled.div`
display: flex;
gap: 8px;
margin-bottom: 8px;

> div {
    flex: 1;
}
`

export const ButtonSecondary = styled.button`
width: 100%;
height: 40px;
background-color: transparent;
color: ${({ theme }) => theme.colors.secondary};
border: 1px solid ${({ theme }) => theme.colors.secondary};
font-size: 14px;
font-weight: bold;
cursor: pointer;
`

