import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
 

import { extendTheme, ChakraProvider } from "@chakra-ui/react";

const theme = extendTheme({
  fonts: {
    heading: `'Inter', sans-serif`,
    body: `'Inter', sans-serif`,
  },
});
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode theme={theme}>
    <ChakraProvider>
      <App />
    </ChakraProvider>
  </React.StrictMode>,
)
