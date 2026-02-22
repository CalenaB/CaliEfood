import styled from 'styled-components'

export const Footer = styled.footer`
    background-color: #ffebd9;
    padding: 40px 0;
    text-align: center;
    color: ${({ theme }) => theme.colors.primary};
    width: 100%;
`

export const Logo = styled.img`
    width: 85%;
    max-width: 160px;
    margin-bottom: 24px;
`

export const Social = styled.div`
    display: flex;
    justify-content: center;
    gap: 16px;
    margin: 24px 0;

    a {
    width: 32px;
    height: 32px;
    background-color: ${({ theme }) => theme.colors.primary};
    color: #ffebd9;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    text-decoration: none;
    font-size: 16px;
    transition: opacity 0.3s ease;

    &:hover {
        opacity: 0.8;
    }
    }
`

export const Text = styled.p`
    max-width: 480px;
    margin: 0 auto;
    padding: 0 16px;
    font-size: 10px;
    line-height: 1.6;
`