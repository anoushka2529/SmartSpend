import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Layout from "./components/Layout";
import Reports from "./pages/Reports";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import AddSubscription from "./pages/AddSubscription";
import Budget from "./pages/Budget";
import WasteAlerts from "./pages/WasteAlerts";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<Layout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/expense" element={<AddExpense />} />

          <Route path="/subscription" element={<AddSubscription />} />

          <Route path="/budget" element={<Budget />} />

          <Route path="/waste-alerts" element={<WasteAlerts />} />

          <Route path="/profile" element={<Profile />} />
          
          <Route path="/reports" element={<Reports />} />
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;