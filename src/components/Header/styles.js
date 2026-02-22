import styled from 'styled-components'

export const Container = styled.header`
    background-color: ${({ theme }) => theme.colors.secondary};
    padding: 24px 0;
`

export const Content = styled.div`
    max-width: 1024px;
    margin: 0 auto;
    padding: 0 16px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    span {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 14px;
    font-weight: bold;
    }

    img {
    height: 36px;
    }
`
