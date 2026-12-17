import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from '../features/auth/pages/LoginPage.jsx';
import { RegisterPage } from '../features/auth/pages/RegisterPage.jsx';
import { Base64Page } from '../features/base64/pages/Base64Page.jsx';
import { DesignSystemPage } from '../features/design-system/pages/DesignSystemPage.jsx';
import { FoundationPage } from '../features/foundation/pages/FoundationPage.jsx';
import { JsonFormatterPage } from '../features/json-formatter/pages/JsonFormatterPage.jsx';
import { MarkdownEditorPage } from '../features/markdown-editor/pages/MarkdownEditorPage.jsx';
import { PortfolioPage } from '../features/portfolio/pages/PortfolioPage.jsx';
import { RegexTesterPage } from '../features/regex-tester/pages/RegexTesterPage.jsx';
import { TimestampConverterPage } from '../features/timestamp-converter/pages/TimestampConverterPage.jsx';
import { ToolsDirectoryPage } from '../features/tools/pages/ToolsDirectoryPage.jsx';
import { UuidGeneratorPage } from '../features/uuid-generator/pages/UuidGeneratorPage.jsx';
import { MainLayout } from '../shared/components/layout/MainLayout.jsx';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route
        path="/login"
        element={
          <MainLayout>
            <LoginPage />
          </MainLayout>
        }
      />
      <Route
        path="/register"
        element={
          <MainLayout>
            <RegisterPage />
          </MainLayout>
        }
      />
      <Route
        path="/tools"
        element={
          <MainLayout>
            <ToolsDirectoryPage />
          </MainLayout>
        }
      />
      <Route
        path="/tools/json-formatter"
        element={
          <MainLayout>
            <JsonFormatterPage />
          </MainLayout>
        }
      />
      <Route
        path="/tools/base64"
        element={
          <MainLayout>
            <Base64Page />
          </MainLayout>
        }
      />
      <Route
        path="/tools/uuid-generator"
        element={
          <MainLayout>
            <UuidGeneratorPage />
          </MainLayout>
        }
      />
      <Route
        path="/tools/regex-tester"
        element={
          <MainLayout>
            <RegexTesterPage />
          </MainLayout>
        }
      />
      <Route
        path="/tools/timestamp-converter"
        element={
          <MainLayout>
            <TimestampConverterPage />
          </MainLayout>
        }
      />
      <Route
        path="/tools/markdown-editor"
        element={
          <MainLayout>
            <MarkdownEditorPage />
          </MainLayout>
        }
      />
      <Route
        path="/foundation"
        element={
          <MainLayout>
            <FoundationPage />
          </MainLayout>
        }
      />
      <Route path="/design-system" element={<DesignSystemPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
