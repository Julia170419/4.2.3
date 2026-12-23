import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'
import { createTheme, MantineProvider } from '@mantine/core';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { setupStore } from './store/store';
import App from './App.tsx'
import "@fontsource-variable/open-sans/wght.css";
// import '@mantine/core/styles.layer.css';
import './index.css'

const store = setupStore();

const theme = createTheme({
  fontFamily: 'Open Sans Variable, sans-serif',
  primaryColor: 'cyan',
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <MantineProvider theme={theme}>
          <App />
        </MantineProvider>
      </Provider>
    </BrowserRouter>
  </StrictMode>
)
