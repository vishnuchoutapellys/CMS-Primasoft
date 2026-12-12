import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./pages/CatalogPage";
import { DetailPage } from "./pages/DetailPage";
import { EditorialPage } from "./pages/EditorialPage";
import { ContactPage } from "./pages/ContactPage";
import { LoginPage } from "./pages/LoginPage";
import { ContentDashboardRoute } from "./components/ContentDashboardRoute";
import { FooterPageView } from "./components/FooterPageView";
import { SiteContentProvider } from "./context/SiteContentContext";

export function App() {
  return (
    <SiteContentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* About Us */}
          <Route
            path="/about"
            element={<EditorialPage routeKey="/about/company-profile" />}
          />
          <Route
            path="/about/company-profile"
            element={<EditorialPage routeKey="/about/company-profile" />}
          />
          <Route
            path="/about/mission-vision"
            element={<EditorialPage routeKey="/about/mission-vision" />}
          />
          <Route
            path="/about/culture"
            element={<EditorialPage routeKey="/about/culture" />}
          />

          {/* Services */}
          <Route
            path="/services"
            element={
              <CatalogPage
                category="services"
                title="Services"
                subtitle="Comprehensive IT consulting, application delivery, testing, data, and staffing solutions."
                basePath="/services"
              />
            }
          />
          <Route
            path="/services/:slug"
            element={<DetailPage category="services" backPath="/services" />}
          />

          {/* Solutions */}
          <Route
            path="/solutions"
            element={
              <CatalogPage
                category="solutions"
                title="Solutions"
                subtitle="Enterprise platforms, portals, collaboration, data, and business management solutions."
                basePath="/solutions"
              />
            }
          />
          <Route
            path="/solutions/:slug"
            element={<DetailPage category="solutions" backPath="/solutions" />}
          />

          {/* Industries */}
          <Route
            path="/industries"
            element={
              <CatalogPage
                category="industries"
                title="Industries"
                subtitle="Domain-focused IT consulting and staffing across global business verticals."
                basePath="/industries"
              />
            }
          />
          <Route
            path="/industries/:slug"
            element={<DetailPage category="industries" backPath="/industries" />}
          />

          {/* Careers & Contact */}
          <Route path="/careers" element={<EditorialPage routeKey="/careers" />} />
          <Route
            path="/careers/lca"
            element={<EditorialPage routeKey="/careers/lca" />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<ContentDashboardRoute />} />

          {/* Footer Pages & Custom Footer Routes */}
          <Route path="/privacy-policy" element={<FooterPageView />} />
          <Route path="/terms-of-use" element={<FooterPageView />} />
          <Route path="/equal-opportunity" element={<FooterPageView />} />

          {/* Dynamic Fallback for any new custom footer route added in /dashboard */}
          <Route path="*" element={<FooterPageView />} />
        </Routes>
      </BrowserRouter>
    </SiteContentProvider>
  );
}

export default App;