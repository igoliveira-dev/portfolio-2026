import { createGlobalStyle } from "styled-components";

export const colors = {
    principal: 'rgba(167, 99, 223, 0.91)'
}


export const breakpoints = {
  desktop: '1024px',
  tablet: '768px'
}

export const GlobalCss = createGlobalStyle`

* {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html {
        scroll-behavior: smooth;
}

    #root {
        width: 100%;
        margin: 0;
        padding: 0;
}

    .container {
        margin: 0 auto;
        width: 100%;
        max-width: 1024px;
    }
 `