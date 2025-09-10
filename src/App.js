import "./App.css";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import RecomendationSelector from "./Components/RecomendationSelector/RecomendationSelector";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Home from "./Components/Home";
import ViewPosts from "./Components/ViewPosts";
import CreatePost from "./Components/CreatePost";
import ProfileEdit from "./Components/ProfileEdit";
import Profile from "./Components/Profile/Profile";
import RegistrationSuccess from "./Components/RegistrationSuccess";

function App() {
  return (
    <>
      <Header />
      <main>
        <BrowserRouter>
          <Routes>
            <Route
              path="/recommendations"
              element={<RecomendationSelector />}
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/registrationSuccess"
              element={<RegistrationSuccess />}
            />
            <Route path="/home" element={<Home />} />
            <Route path="/post/:postId" element={<ViewPosts />} />
            <Route path="/viewPosts" element={<ViewPosts />} />
            <Route path="/createPost" element={<CreatePost />} />
            <Route path="/user/:userId" element={<Profile />} />
            <Route path="/user/:userId/edit" element={<ProfileEdit />} />
          </Routes>
        </BrowserRouter>
      </main>
      <Footer />
    </>
  );
}

export default App;
