import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  html, body {
    width: 100%;
    margin: 0 auto;
    padding: 0;
    overflow: hidden;
    background-color: rgba(0, 0, 0, 0);
    font-size: 18px;
  }


  #app {
    width: 100%;
  }
`;
