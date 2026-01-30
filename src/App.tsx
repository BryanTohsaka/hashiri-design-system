import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import {
  OverviewPage,
  ColorsPage,
  TypographyPage,
  TokensPage,
  ComponentsPage,
  LibrariesPage
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/colors" element={<ColorsPage />} />
          <Route path="/typography" element={<TypographyPage />} />
          <Route path="/tokens" element={<TokensPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/libraries" element={<LibrariesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
