import styled from "styled-components";
import { breakpoints } from "../../styles";

export const Contacts = styled.div`
    max-width: 1152px;
    padding: 80px 16px;
    margin: 0 auto;

    h2 {
        font-size: 36px;
        margin-bottom: 16px;
    }

    ul {
        display: grid;
        grid-template-columns: 1fr 1fr;
        margin-top: 56px;
        list-style: none;
        gap: 48px;
        width: 100%;

        @media (max-width: ${breakpoints.tablet}) {
        display: block;
        }
    }

    li {
        display: flex;
        padding: 16px;
        gap: 16px;
        text-align: left;
        align-items: center;

        @media (max-width: ${breakpoints.tablet}) {
            margin-bottom: 16px;
        }

        &:hover {
            transform: scale(1.025);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
}
`

    export const IconName = styled.p`
        font-size: 14px;
        color: #6A7282;
`
    export const ContactInfo = styled.p` 
        font-size: 16px;
        color: #101828;
`