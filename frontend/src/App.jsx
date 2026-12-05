import { useState } from "react";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import InstructorAnalysis from "./pages/instructors_analysis.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import InstructorDashboard from "./pages/InstructorDashboard.jsx";
import Modules from "./pages/Modules.jsx";
import { navigate, usePath } from "./router";
import { NOT_BUILT_YET } from "./data/links.js";

function App() {
  // Login is the default page
  const [page, setPage] = useState("login");

  // Store the logged-in user's information
  const [user, setUser] = useState(null);

  // Store completed learning modules/lessons
  const [completed, setCompleted] = useState([]);

  // Get the current URL path
  const path = usePath();

  // Check whether the user is viewing a learning module
  const isModulePage = Boolean(
    user &&
    (page === "learner" || page === "instructor") &&
    path.startsWith("/modules/")
  );

  // Called after successful login
  function handleLoginSuccess(userData) {
    setUser(userData);

    // Ensure the user lands on the dashboard, not a module
    navigate("/");

    if (userData.role === "instructor") {
      setPage("instructor");
    } else {
      setPage("learner");
    }
  }

  // Return to the appropriate dashboard
  function goToDashboard() {
    navigate("/");

    if (user.role === "instructor") {
      setPage("instructor");
    } else {
      setPage("learner");
    }
  }

  // Open profile page
  function openProfile() {
    navigate("/");
    setPage("profile");
  }

  // Open instructor analysis page
  function openStudentAnalysis() {
    navigate("/");
    setPage("analysis");
  }

  // Track lesson completion
  function toggleComplete(id) {
    setCompleted((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  }

  // Log out and return to login page
  async function handleLogout() {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      setUser(null);
      setCompleted([]);
      navigate("/");
      setPage("login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }
  const headerProps = user && {
    searchPlaceholder: "Search modules, topics or cases",
    menuLinks: [
      { label: "Quiz history", href: NOT_BUILT_YET, isCurrent: false },
    ],
    userName: user.username,
    roleLabel: user.role === "instructor" ? "Instructor" : "Student",
    onLogout: handleLogout,
    onOpenProfile: openProfile,
  };
  function handleProfileSaved(updatedUser, requiresLogin) {
    navigate("/");

    if (requiresLogin) {
        setUser(null);
        setCompleted([]);
        setPage("login");
        return;
    }

    setUser(updatedUser);

    setPage(
        updatedUser.role === "instructor"
            ? "instructor"
            : "learner"
    );
}

  return (
    <>
      {/* Login Page */}
      {page === "login" && !user && (
        <Login
          onGoSignup={() => setPage("signup")}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Signup Page */}
      {page === "signup" && !user && (
        <Signup
          onGoLogin={() => setPage("login")}
        />
      )}

      {/* Instructor Dashboard */}
      {page === "instructor" && user && !isModulePage && (
        <InstructorDashboard
          userName={user.username}
          onLogout={handleLogout}
          onOpenStudentAnalysis={openStudentAnalysis}
          onOpenProfile={openProfile}
        />
      )}

      {/* Instructor Analysis Page */}
      {page === "analysis" && user && (
        <InstructorAnalysis
          userName={user.username}
          onBackToDashboard={goToDashboard}
          onLogout={handleLogout}
          onOpenProfile={openProfile}
        />
      )}

      {/* Student Dashboard */}
      {page === "learner" && user && !isModulePage && (
        <StudentDashboard
          userName={user.username}
          onLogout={handleLogout}
          onOpenProfile={openProfile}
        />
      )}

      {/* Learning Modules Page */}
      {/* Not linked to dashboards yet */}
      {isModulePage && (
        <Modules
          completed={completed}
          onToggleComplete={toggleComplete}
          onBack={goToDashboard}
          headerProps={headerProps}
        />
      )}

      {/* Profile Page */}
      {page === "profile" && user && (
        <>
          <button
            type="button"
            onClick={goToDashboard}
          >
            Back to Dashboard
          </button>

          <ProfilePage onSaved={handleProfileSaved} />
        </>
      )}
    </>
  );
}

export default App;




