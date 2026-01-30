import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer, ChatbotGuide } from './components';
import Home from './pages/Home/Home';
import Clubs from './pages/Clubs/Clubs';
import ClubDetail from './pages/ClubDetail/ClubDetail';
import Events from './pages/Events/Events';
import Chat from './pages/Chat/Chat';
import Blogs from './pages/Blogs/Blogs';
import BlogDetail from './pages/BlogDetail/BlogDetail';
import Profile from './pages/Profile/Profile';
import Payment from './pages/Payment/Payment';
import './styles/global.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/clubs/:id" element={<ClubDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:id" element={<BlogDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </main>
        <Footer />
        <ChatbotGuide />
      </div>
    </Router>
  );
}

export default App;
