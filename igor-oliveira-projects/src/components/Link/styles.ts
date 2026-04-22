import styled from "styled-components"


export const Button = styled.a<{$black: boolean}>`
    background-color: ${({ $black }) => ($black ? '#0d0d1bef' : '#fff')};
    color: ${({ $black }) => ($black ? '#fff' : '#000000dc')};
    border-radius: 8px;
    margin-top: 64px;
    display: inline-flex;
    padding: 20px 16px;
    font-size: 14px;
    font-weight: bold;
    text-decoration: none;
    height: 16px;
    align-items: center;
    border: 1px solid transparent;

    svg {
        color: red;
    }

    &:hover {
        border-color: #11111163;
        background-color: ${({ $black }) => ($black ? '#070716e0' : '#fff')};
    }
`