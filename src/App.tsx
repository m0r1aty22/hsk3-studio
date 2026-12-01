import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { LearningProvider } from './store/LearningProvider';
import { LearningProvider, useLearning } from './store/LearningProvider';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { PlacementTestPage } from './pages/PlacementTestPage';
import { UnitPage } from './pages/UnitPage';
import { ReviewPage } from './pages/ReviewPage';
import { HanziStudioPage } from './pages/HanziStudioPage';
import { PracticePage } from './pages/PracticePage';
import { ExamRoomPage } from './pages/ExamRoomPage';
import { DictionaryPage } from './pages/DictionaryPage';
import { SettingsPage } from './pages/SettingsPage';

function LegacyUnitRedirect() {
  const { unitId } = useParams();
  return <Navigate to={`/unit/3/${unitId ?? '1'}`} replace />;
}

function BeginnerUnitRedirect() {
  const { setActiveLevel } = useLearning();
  useEffect(() => {
    setActiveLevel('0');
  }, [setActiveLevel]);
  return <Navigate to="/" replace />;
}

export function App() {
  return (
    <BrowserRouter>
      <LearningProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/placement" element={<PlacementTestPage />} />
            <Route path="/unit/0/:unitId" element={<BeginnerUnitRedirect />} />
            <Route path="/unit/:level/:unitId" element={<UnitPage />} />
            <Route path="/unit/:unitId" element={<LegacyUnitRedirect />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/hanzi" element={<HanziStudioPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/exam" element={<ExamRoomPage />} />
            <Route path="/dictionary" element={<DictionaryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </LearningProvider>
    </BrowserRouter>
  );
}

export default App;
