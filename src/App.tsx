import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import AppLayout from "../src/ui/AppLayout.tsx";
import Home from "./pages/Home.tsx";
import Shop from "./pages/Shop.tsx";
import ProductCard from "./features/products/ProductDetails.tsx";
import NewArrivals from "./pages/NewArrivals.tsx";
import DealsPage from "./pages/DealsPage.tsx";
import CartPage from "./pages/CartPage.tsx";
import WishlistPage from "./pages/WishlistPage.tsx";
import AccountPage from "./pages/AccountPage.tsx";
import ShippingInfo from "./pages/ShippingInfo.tsx";
import FAQ from "./pages/Faq.tsx";
import ContactUs from "./pages/ContactUs.tsx";
import AboutUs from "./pages/AboutUs.tsx";
import Blog from "./pages/Blog.tsx";
import Sustainability from "./pages/Sustainability.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TermsOfService from "./pages/TermsOfService.tsx";
import CookiePolicy from "./pages/CookiePolicy.tsx";
import RateUs from "./features/reviews/RateUs.tsx";
import NotFound from "./pages/NotFound.tsx";
import AdminRoute from "./features/admin/AdminRoute";

const AdminLayout = lazy(() => import("./features/admin/AdminLayout.tsx"));
const AdminOverview = lazy(() => import("./features/admin/AdminOverview.tsx"));
const AdminCarousel = lazy(() => import("./features/admin/AdminCarousel.tsx"));
const AdminProducts = lazy(() => import("./features/admin/AdminProducts.tsx"));
const AdminDeals = lazy(() => import("./features/admin/AdminDeals.tsx"));
const AdminUsers = lazy(() => import("./features/admin/AdminUsers.tsx"));
const AdminReviews = lazy(() => import("./features/admin/AdminReviews.tsx"));
const AdminPolicies = lazy(() => import("./features/admin/AdminPolicies.tsx"));
const AdminSocialApps = lazy(
  () => import("./features/admin/AdminSocialApps.tsx"),
);

function RouteFallback() {
  return (
    <div className="flex justify-center py-24">
      <ClipLoader color="#0b3d2e" size={38} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate replace to="/home" />} />
            <Route path="/home" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:id" element={<ProductCard />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/new-arrivals" element={<NewArrivals />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/shipping" element={<ShippingInfo />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/rate-us" element={<RateUs />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin Dashboard */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="carousel" element={<AdminCarousel />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="deals" element={<AdminDeals />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="reviews" element={<AdminReviews />} />
              <Route path="policies" element={<AdminPolicies />} />
              <Route path="social-apps" element={<AdminSocialApps />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
