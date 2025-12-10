import GlobalStyles from "./styles/GlobalStyles.ts";
import { ThemeProvider } from "styled-components";
import { LightTheme } from "./styles/themes.ts";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home.tsx";
import Result from "./pages/Result.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
    const client = new QueryClient();

    return (
        <>
            <ThemeProvider theme={LightTheme}>
                <GlobalStyles />
                <QueryClientProvider client={client}>
                    <BrowserRouter>
                        <Routes>
                            <Route path={"/"} element={<Home />} />
                            <Route path={"/"} element={<Result />} />
                        </Routes>
                    </BrowserRouter>
                </QueryClientProvider>
            </ThemeProvider>
        </>
    );
}

export default App;
