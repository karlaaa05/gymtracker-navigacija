import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

function PlaceholderPage({ title }) {
  return (
    <section style={{ padding: "24px", color: "#f5f0ff" }}>
      <h1>{title}</h1>
      <p>Privremeni prikaz rute za Task 5 (GymTracker).</p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<PlaceholderPage title="Početna" />} />
          <Route path="lokacije" element={<PlaceholderPage title="Lokacije" />} />
          <Route path="raspored" element={<PlaceholderPage title="Raspored" />} />
          <Route path="clanarina" element={<PlaceholderPage title="Članarina" />} />
          <Route path="obavijesti" element={<PlaceholderPage title="Obavijesti" />} />
          <Route path="racun" element={<PlaceholderPage title="Moj račun" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}