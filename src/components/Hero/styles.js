import styled from 'styled-components'
import heroBg from '../../assets/hero-bg.png'

export const Hero = styled.header`
    width: 100%;
    height: 384px;
    position: relative;
    overflow: hidden;
    background-color: ${({ theme }) => theme.colors.secondary};
    background-image: url(${heroBg});
    background-repeat: repeat;
    background-position: center -24px;
    background-size: auto;
`

export const Container = styled.div`
    width: 100%;
    height: 100%;
    position: relative;
`

export const Logo = styled.img`
    width: 125px;
    height: auto;
    position: absolute;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
`

export const Title = styled.h1`
    width: 539px;
    height: 84px;
    position: absolute;
    top: 236px;
    left: 50%;
    transform: translateX(-50%);
    margin: 0;
    padding: 0;
    color: ${({ theme }) => theme.colors.primary};

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`

export const TitleLine = styled.span`
    display: block;
    font-family: 'Roboto', sans-serif;
    font-weight: 900;
    font-size: 36px;
    line-height: 36px;
    text-align: center;
    white-space: nowrap;
`