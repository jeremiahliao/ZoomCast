import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from "react-router-dom";
import { Home } from './pages/home';
import { SignIn } from './pages/signin';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Settings } from './pages/settings';
import { StepOne } from './pages/upload-setup/StepOne';
import { StepTwo } from './pages/upload-setup/StepTwo';
import { StepThree } from './pages/upload-setup/StepThree';
import { StepFour } from './pages/upload-setup/StepFour';


function App() {
    return (
       <HashRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/" element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    } />
                    <Route path="/settings" element={
                        <ProtectedRoute>
                            <Settings />
                        </ProtectedRoute>
                    } />
                    <Route path="/step-one" element={
                        <ProtectedRoute>
                            <StepOne />
                        </ProtectedRoute>
                    } />
                    <Route path="/step-two" element={
                        <ProtectedRoute>
                            <StepTwo />
                        </ProtectedRoute>
                    } />
                    <Route path="/step-three" element={
                        <ProtectedRoute>
                            <StepThree />
                        </ProtectedRoute>
                    } />
                    <Route path="/step-four" element={
                        <ProtectedRoute>
                            <StepFour />
                        </ProtectedRoute>
                    } />
                </Routes>
            </AuthProvider>
       </HashRouter>
    )
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
