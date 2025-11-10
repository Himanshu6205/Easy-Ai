import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import WriteArticals from "./pages/WriteArticals";
import BlogTitle from "./pages/BlogTitles";
import Community from "./pages/Community";
import GenerateImages from "./pages/GenerateImages";
import RemovbeObjects from "./pages/RemovbeObjects";
import RemoveBackground from "./pages/RemoveBackground";
import ReviewResuma from "./pages/ReviewResuma";
import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

function App() {
  const { getToken } = useAuth();
  useEffect(() => {
    getToken().then((token) => {
      console.log(token);
    });
  });

  return (
    <>
      <div>
        <Toaster />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="write-article" element={<WriteArticals />} />
            <Route path="blog-titles" element={<BlogTitle />} />
            <Route path="community" element={<Community />} />
            <Route path="generate-images" element={<GenerateImages />} />
            <Route path="remove-object" element={<RemovbeObjects />} />
            <Route path="remove-background" element={<RemoveBackground />} />
            <Route path="review-resume" element={<ReviewResuma />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
