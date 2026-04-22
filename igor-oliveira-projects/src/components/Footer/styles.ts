import styled from "styled-components";
import { breakpoints } from "../../styles";

export const FooterContainer = styled.footer`
    background-color: #461b57ff;
    width: 100%;
    display: block;
    padding: 48px 16px;
    color: #fff;

    @media (max-width: ${breakpoints.tablet}) {
        max-width: 100%;
    }
`

export const FooterInfos = styled.div`
    display: flex;
    justify-content: space-between;
    width: 1152px;
    text-align: left;
    margin: 0 auto;

    h3 {
        font-size: 24px;
        font-weight: 500;
        margin-bottom: 8px;
    }

    p {
        font-size: 16px;
        color: #99A1AF;
    }

    .d-block {
        display: block;
    }

    ul {
        display: flex;
        gap: 24px;
        margin-top: 16px;

        .icon:hover {
            stroke: #fff;
            transform: scale(1.1);
    }
}
   
`

export const CreatedIn = styled.div`
    border-top: 1px solid #5a5858ff;
    max-width: 1152px;
    margin: 0 auto;
    margin-top: 32px;

    P {
        margin: 0 auto;
        margin-top: 32px;
        color: #99A1AF;
        font-size: 16px;
    }
    
`