import styled from 'styled-components'

export const Card = styled.div`
    border: 1px solid ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
`

export const Image = styled.img`
    width: 100%;
    height: 170px;
    object-fit: cover;
`

export const Content = styled.div`
    padding: 8px;

    h3 {
    font-size: 16px;
    margin-bottom: 8px;
    }

    p {
    font-size: 14px;
    line-height: 1.4;
    margin-bottom: 8px;
    }

    button {
    width: 100%;
    background-color: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.primary};
    border: none;
    padding: 6px;
    font-size: 14px;
    cursor: pointer;
    }
`

