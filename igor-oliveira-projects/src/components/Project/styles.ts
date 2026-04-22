import styled from "styled-components";
import { breakpoints } from "../../styles";

export const ContainerProject = styled.div`
    max-width: 544px;
    display: block;
    padding: 0;
    font-family: sans-serif;

    img {
        width: 100%;
        height: 306px;
        object-fit: cover;
        border-radius: 8px 8px 0 0;
        overflow: hidden;

        &:hover {
            transform: scale(1.015);
            transition: transform 0.5s ease;
        }
    }

    @media (max-width: ${breakpoints.tablet}) {
        margin-bottom: 16px;
    }
`

export const CardContent = styled.div`
    display: block;
    padding: 24px;
    margin: 0 auto;
    text-align: left;

    h3 {
        font-size: 22px;
        margin-bottom: 12px;
        color: #0A0A0A;
    }

    p {
        font-size: 16px;
        color: #4A5565;
        margin-bottom: 12px;
    }

    ul {
        display: flex;
        gap: 16px;
        padding-left: 16px;
        list-style: none;
        margin-bottom: 16px;
}
`

export const ProjectSkills = styled.li`
    font-size: 14px;
    color: #383e57ff;
    border-radius: 8px;
    padding: 2px 6px;
    background-color: #dfd8d8ff;
`

export const ButtonsProject = styled.div`
    display: flex;
    gap: 8px;
    padding-left: 16px;
`

export const ButtonCard = styled.a<{$black: boolean}>`
    padding: 4px 8px;
    border-radius: 8px;
    border: none;
    display: flex;
    gap: 12px;
    background-color: ${({$black}) => $black ? '#000' : '#fff'};
    color: ${({$black}) => $black ? '#fff' : '#000'};
    justify-content: center;
    align-items: center;
    cursor: pointer;
    text-decoration: none;

    &:hover {
            transform: scale(1.015);
            background-color: ${({$black}) => $black ? '#000000e3' : ''};
            transition: transform 0.1s ease;
            box-shadow: ${({$black}) => $black ? 'none' : '0 4px 12px rgba(0, 0, 0, 0.3)'};
        }


    p {
            font-size: 14px;
            color: ${({$black}) => $black ? '#fff' : '#000'};
            font-weight: 600;
            margin-bottom: 0;
    }
`