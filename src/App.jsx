import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./assets/Page/Home";
import NewsDetailPage from "./assets/Page/NewsDetailPage";
import Header from "./assets/components/Header/Header"
import Footer from "./assets/components/Footer/Footer";


export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news-detail" element={<NewsDetailPage />} />
      </Routes>
      <Footer />  
    </Router>
  );
}