import styled from "styled-components";
import { breakpoints } from "../../styles";

export const ProjectsList = styled.div`
    padding-top: 120px;
    max-width: 1152px;
    margin: 0 auto;
    padding-bottom: 80px;

    h2 {
        font-size: 36px;
        margin-bottom: 16px;
    }
`

export const Description = styled.p`
    color: #474646ff
    font-size: 20px;
    margin-bottom: 60px;
`

export const GridProjects = styled.ul`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    width: 100%;
    list-style: none;

    @media (max-width: ${breakpoints.tablet}) {
        display: block;
    }
`