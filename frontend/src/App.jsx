import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/protectedRoute.jsx";
import Format from "./components/format.jsx";
import Home from "./pages/home.jsx";
import About from "./pages/about.jsx";
import Projects from "./pages/projects.jsx";
import Services from "./pages/services.jsx";
import Reviews from "./pages/reviews.jsx";
import Contact from "./pages/contact.jsx";
import AdminDashboard from "./pages/adminDashboard.jsx";
import SignIn from "./pages/signIn.jsx";
import SignUp from "./pages/signUp.jsx";
import ProjectList from "./pages/admin/projectList.jsx";
import ProjectForm from "./pages/admin/projectForm.jsx";
import ServiceList from "./pages/admin/serviceList.jsx";
import ServiceForm from "./pages/admin/serviceForm.jsx";
import ReferenceList from "./pages/admin/referenceList.jsx";
import ReferenceForm from "./pages/admin/referenceForm.jsx";
import UserList from "./pages/admin/userList.jsx";
import UserForm from "./pages/admin/userForm.jsx";
import NotFound from "./pages/notFound.jsx";
import "./css/style.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Format />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="services" element={<Services />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="contact" element={<Contact />} />
            <Route path="signin" element={<SignIn />} />
            <Route path="signup" element={<SignUp />} />

            <Route element={<ProtectedRoute />}>
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="admin/projects" element={<ProjectList />} />
              <Route path="admin/projects/new" element={<ProjectForm />} />
              <Route path="admin/projects/:id/edit" element={<ProjectForm />} />
              <Route path="admin/services" element={<ServiceList />} />
              <Route path="admin/services/new" element={<ServiceForm />} />
              <Route path="admin/services/:id/edit" element={<ServiceForm />} />
              <Route path="admin/references" element={<ReferenceList />} />
              <Route path="admin/references/new" element={<ReferenceForm />} />
              <Route path="admin/references/:id/edit" element={<ReferenceForm />} />
              <Route path="admin/users" element={<UserList />} />
              <Route path="admin/users/new" element={<UserForm />} />
              <Route path="admin/users/:id/edit" element={<UserForm />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
