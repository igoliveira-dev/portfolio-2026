import styled from "styled-components";
import { breakpoints, colors } from "../../styles";

export const Header = styled.header`
    display: flex;
    justify-content: space-between;
    max-width: 100%;
    padding: 16px 218px;
    position: sticky;
    top: 0;
    background-color: #fff;
    text-align: center;

    @media (max-width: ${breakpoints.tablet}) {
        justify-content: center;
    }


    div {
        display: flex;
        gap: 32px;

        p {
            font-size: 24px;
            color: #000;
            font-weight: 500;

            &:hover {
            color: ${colors.principal};
            }

            @media (max-width: ${breakpoints.tablet}) {
                display: none;
            }
        }

        a {
            text-decoration: none;
            color: #374151;
            font-weight: 500;

            &:hover {
            color: ${colors.principal};
            }
        }
    }
`