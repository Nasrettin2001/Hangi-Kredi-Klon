import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import KrediHesaplama from "./components/KrediHesaplama";
import KrediTurleri from "./components/KrediTurleri";
import KrediSorgula from "./components/KrediSorgula";
import * as serviceWorker from "./serviceWorker";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hesapla" element={<KrediHesaplama />} />
          <Route path="/kredi-turleri" element={<KrediTurleri />} />
          <Route path="/sorgula" element={<KrediSorgula />} />
        </Routes>
      </div>
    </Router>
  );
}

// PWA Service Worker'ı kaydet
serviceWorker.register();

export default App;
