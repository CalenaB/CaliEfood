import styled from 'styled-components'

export const Container = styled.div`
display: flex;
justify-content: flex-end;
min-height: 100vh;
`

export const Sidebar = styled.aside`
background-color: #e66767;
width: 360px;
padding: 24px;
color: #fff;

h2 {
    margin-bottom: 16px;
}

p {
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 16px;
}
`

export const Button = styled.button`
width: 100%;
padding: 8px;
background-color: #fff;
color: #e66767;
border: none;
font-weight: bold;
cursor: pointer;
`
