
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowserItems";
import ItemDetails from "./pages/ItemDetails";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/report"
            element={<ReportItem />}
          />

          <Route
            path="/browse"
            element={<BrowseItems />}
          />

          <Route
            path="/item/:id"
            element={<ItemDetails />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
