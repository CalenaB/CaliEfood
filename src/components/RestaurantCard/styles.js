import styled from 'styled-components'
import { FaStar } from 'react-icons/fa'

export const Card = styled.div`
    width: 472px;
    height: 398px;
    box-sizing: border-box;
    position: relative;
    background-color: transparent;

    border-style: solid;
    border-color: #e66767;
    border-width: 0px 1px 1px 1px;

    display: flex;
    flex-direction: column;
`

export const ImageWrapper = styled.div`
    width: 472px;
    height: 217px;
    position: relative;
    overflow: hidden;
    box-sizing: border-box;
    opacity: 1;

    img {
    width: 472px;
    height: 217px;
    object-fit: cover;
    display: block;
    opacity: 1;
    }
`

export const TagsOverlay = styled.div`
    position: absolute;
    top: 16px;
    right: 16px;
    display: flex;
    gap: 8px;
`

export const Tag = styled.span`
    background-color: #e66767;
    color: #ffffff;
    width: ${({ variant }) => (variant === 'featured' ? '121px' : '61px')};
    height: 26px;
    opacity: 1;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    font-family: Roboto, sans-serif;
    font-weight: 700;
    font-size: 12px;
    line-height: 1;
    letter-spacing: 0;

    white-space: nowrap;
    box-sizing: border-box;
`

export const Content = styled.div`
    width: 472px;
    height: 181px;
    box-sizing: border-box;

    background-color: #ffffff;
    opacity: 1;

    padding: 8px;
    display: flex;
    flex-direction: column;
`

export const HeaderRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
`

export const Title = styled.h3`
    width: 92px;
    height: 21px;
    margin: 0;
    padding: 0;
    opacity: 1;

    font-family: Roboto, sans-serif;
    font-weight: 700;
    font-style: normal;
    font-size: 18px;
    line-height: 18px;
    letter-spacing: 0;

    color: #e66767;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`

export const RatingBox = styled.div`
    width: 55px;
    height: 21px;
    box-sizing: border-box;
    opacity: 1;

    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;

    font-family: Roboto, sans-serif;
    font-weight: 700;
    font-size: 14px;
    line-height: 21px;
    letter-spacing: 0;

    color: #e66767;

    flex-shrink: 0;
`

export const StarIcon = styled(FaStar)`
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    color: #ffb930;
`

export const Description = styled.p`
    width: 456px;
    height: 88px;
    margin: 0;
    padding: 0;
    opacity: 1;

    font-family: Roboto, sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: 14px;
    line-height: 22px;
    letter-spacing: 0;

    color: #111111;

    overflow: hidden;
`

export const SaibaMaisButton = styled.a`
    width: 82px;
    height: 24px;
    box-sizing: border-box;

    margin-top: auto;
    align-self: flex-start;

    background-color: #e66767;
    color: #ffffff;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    font-family: Roboto, sans-serif;
    font-weight: 700;
    font-size: 14px;
    line-height: 24px;
    letter-spacing: 0;

    text-decoration: none;

    border: none;
    border-radius: 0;

    cursor: pointer;
`