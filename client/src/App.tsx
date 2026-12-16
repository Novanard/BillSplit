import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";
import AuthProvider from "./auth/AuthProvider";
import Navbar from "./components/Navbar";
import ExpensesPage from "./pages/ExpensesPage";
import ExpenseDetailsPage from "./pages/ExpenseDetailsPage";
import ProfilePage from "./pages/ProfilePage";
import BalancesPage from "./pages/BalancesPage";
import ChoresPage from "./pages/ChoresPage";
import ApartmentAdminPage from "./pages/ApartmentAdminPage";
import InsightsPage from "./pages/InsightsPage";
import ExpenseFormPage from "./pages/ExpenseFormPage";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Navbar />
                <main className="container">
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/apartments/:id/expenses" element={<ExpensesPage />} />
                        <Route path="/expenses/:expenseId" element={<ExpenseDetailsPage />} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/apartments/:id/balances" element={<BalancesPage />} />
                        <Route path="/apartments/:id/chores" element={<ChoresPage />} />
                        <Route path="/apartments/:id/admin" element={<ApartmentAdminPage />} />
                        <Route path="/apartments/:id/insights" element={<InsightsPage />} />
                        <Route path="/apartments/:id/expenses/new" element={<ExpenseFormPage />} />
                        <Route path="/expenses/:expenseId/edit" element={<ExpenseFormPage />} />

                        <Route path="*" element={<NotFoundPage />} />

                    </Routes>
                </main>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
