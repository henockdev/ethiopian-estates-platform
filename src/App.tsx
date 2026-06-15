import { Routes, Route } from "react-router-dom";
import { AppProvider } from "./lib/app-context";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ListingsPage } from "./pages/ListingsPage";
import { PropertyDetailPage } from "./pages/PropertyDetailPage";
import { ServicesPage } from "./pages/ServicesPage";
import { AgentsPage } from "./pages/AgentsPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { FAQPage } from "./pages/FAQPage";
import { JournalPage } from "./pages/JournalPage";
import { JournalDetailPage } from "./pages/JournalDetailPage";
import { ContactPage } from "./pages/ContactPage";
import { BookPage } from "./pages/BookPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listings/:id" element={<PropertyDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:id" element={<JournalDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </AppProvider>
  );
}
