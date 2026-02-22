import styled from 'styled-components'

export const List = styled.div`
    width: 100%;
    max-width: 1024px;
    margin: 80px auto 120px;
    padding: 0 16px;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: repeat(2, 472px);
    justify-content: space-between;
    column-gap: 80px;
    row-gap: 48px;

    @media (max-width: 1024px) {
    margin: 40px auto 80px;
    grid-template-columns: 472px;
    justify-content: center;
    column-gap: 0;
    row-gap: 32px;
    }

    @media (max-width: 520px) {
    grid-template-columns: 1fr;
    }
`