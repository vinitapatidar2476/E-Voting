import { Routes, Route } from "react-router-dom";

import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import VoterLogin from "./pages/Voter/VoterLogin";
import VoterDashboard from "./pages/Voter/VoterDashboard";
import Home from "./pages/Home";
import Register from "./components/register";
import AddCandidate from "./pages/Admin/AddCandidate";
import AdminLayout from "./pages/Admin/AdminLayout";
import VoterLayout from "./pages/Voter/VoterLayout";
import VoteNow from "./pages/Voter/VoteNow";
import VoterProfile from "./pages/Voter/VoterProfile";
import ViewVoters from "./pages/Admin/ViewVoters";
import CandidateList from "./pages/Voter/CandidateList";
import ManageVoting from "./pages/Admin/ManageVoting";
import ViewResults from "./pages/Admin/ViewResults";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin-login" element={<AdminLogin />} />

      <Route path="/adminLayout" element={<AdminLayout />}>
        <Route
          path="/adminLayout/adminDashboard"
          element={<AdminDashboard />}
        />
        <Route path="/adminLayout/addCandidate" element={<AddCandidate />} />
        <Route path="/adminLayout/view-voters" element={<ViewVoters />} />
        <Route path="/adminLayout/manage-voting" element={<ManageVoting />} />
        <Route path="/adminLayout/view-results" element={<ViewResults />} />
      </Route>

      <Route path="/voter-login" element={<VoterLogin />} />
      <Route path="/voterLayout" element={<VoterLayout />}>
        <Route
          path="/voterLayout/voterDashboard"
          element={<VoterDashboard />}
        />
        <Route path="/voterLayout/candidate" element={<CandidateList />} />
        <Route path="/voterLayout/vote-now" element={<VoteNow />} />
        <Route path="/voterLayout/profile" element={<VoterProfile />} />
      </Route>
    </Routes>
  );
}

export default App;
