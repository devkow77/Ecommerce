import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useSearchParams,
} from "react-router-dom";
import { AnnouncementBar, Footer, Navbar } from "./components";
import {
  AboutPage,
  CheckoutCancelPage,
  CheckoutSuccessPage,
  ContactPage,
  FavouritesPage,
  HomePage,
  ProductsPage,
  SizeGuidePage,
} from "./pages";

const HomeRoute = () => {
  const [searchParams] = useSearchParams();
  const search = searchParams.toString();

  if (searchParams.get("category")) {
    return <Navigate to={`/products?${search}`} replace />;
  }

  return <HomePage />;
};

const App = () => {
  return (
    <BrowserRouter>
      <div>
        {/* STICKY TOP BAR */}
        <div className="sticky top-0 z-50">
          <AnnouncementBar />
          <Navbar />
        </div>
        {/* MAIN CONTENT */}
        <div>
          <Routes>
            <Route path="/" element={<HomeRoute />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/new" element={<ProductsPage featuredOnly />} />
            <Route path="/favorites" element={<FavouritesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/size-guide" element={<SizeGuidePage />} />
            <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
            <Route path="/checkout/cancel" element={<CheckoutCancelPage />} />
          </Routes>
        </div>
        {/* FOOTER */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
