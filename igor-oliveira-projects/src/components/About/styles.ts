import styled from "styled-components";
import { breakpoints } from "../../styles";

export const About = styled.div`
    padding: 80px 16px;
    max-width: 1152px;
    margin: 0 auto;

    h2 {
        font-size: 32px;
        margin-bottom: 16px;
        margin-top: 32px;
    }

    P {
        font-size: 18px;
        max-width: 768px;
        margin: 0 auto;
        font-size: 20px;
        color: #374151;
    }

    ul {
        list-style: none;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        width: 100%;
        gap: 32px;
        text-align: left;

        @media (max-width: ${breakpoints.tablet}) {
            display: block;

            li {
                margin-bottom: 16px;
            }
        }

        h3 {
            font-size: 20px;
            color: #000;
            font-weight: 600;
            margin-bottom: 16px;
            margin-top: 8px;
        }

        p {
            font-size: 16px;
        }
    }
`

export const Skills = styled.div`
    padding: 4px 12px;
    max-width: 1152px;
    text-align: left;
    width: 100%;
    display: block;
    padding-bottom: 120px;
    padding-top: 36px;
    margin: 0 auto;

    h2 {
        font-size: 24px;
        color: #000;
        font-weight: 600;
        margin-bottom: 16px;
    }

    h3 {
        font-weight: 600;
        font-size: 18px;
        margin-bottom: 16px;
    }

    ul {
        display: flex;
        gap: 8px;
        list-style: none;
        text-align: left;
        padding: 0;
    }
`

export const SkillsGrid = styled.div`
    max-width: 1152px;
    margin: 0 auto;
    text-align: left;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;

    @media (max-width: ${breakpoints.tablet}) {
        display: block;
    }
`

export const Skill = styled.li<{$type: 'frontend' | 'technology'}>`
    background-color: ${({$type}) => ($type === 'frontend' ? '#1b72d638' : 'rgba(210, 97, 233, 0.28)')};
    border-radius: 16px;
    font-size: 14px;
    padding: 0 8px;
    color:${({$type}) => ($type === 'frontend' ? '#0b68d3e1' : 'rgba(192, 22, 226, 0.83)')};

    @media (max-width: ${breakpoints.tablet}) {
        margin-bottom: 24px;
    }
`