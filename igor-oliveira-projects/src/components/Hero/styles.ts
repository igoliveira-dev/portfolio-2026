import { styled } from "styled-components";
import { breakpoints, colors } from "../../styles";

export const Avatar = styled.img`
    height: 128px;
    width: 128px;
    border-radius: 100%;
    margin-bottom: 32px;
    background-position: center;
    background-repeat: no-repeat;
    background-position: center 30%;  
    object-fit: cover;
    margin-top: 24px;
`

export const Title = styled.h1`
    font-size: 60px;
    color: ${colors.principal};

    span {
        color: #000;
    }

    @media (max-width: ${breakpoints.tablet}) {
        font-size: 52px;
    }
`

export const Subtitle = styled.h2`
    color: #3d3a3acb;
    margin-top: 32px;
    margin-bottom: 32px;
`

export const Description = styled.p`
    font-size: 18px;
    max-width: 620px;
    margin: 0 auto;
`

export const Buttons = styled.div`
    padding-top: 12px;
    display: flex;
    padding-bottom: 32px;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    gap: 24px;

`

export const Links = styled.div`
    padding-top: 12px;
    display: flex;
    padding-bottom: 32px;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    gap: 24px;

    a {
    color: #1d1c1ccb;
    cursor: pointer;
    transition: 0.3s;
    font-size: 24px;
    }
    a:hover {
            color: #000;
        }
`