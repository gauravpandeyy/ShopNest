import { Route, Routes } from "react-router-dom";
import AuthLogin from "./pages/auth/Login";
import AuthRegister from "./pages/auth/Register";
import AuthLayout from "./components/auth/layout";
import AdminLayout from "./components/admin-view/layout";
import AdminOrder from "./pages/admin-view/orders";
import AdminProduct from "./pages/admin-view/products";
import AdminFeatures from "./pages/admin-view/features";
import AdminDashBoard from "./pages/admin-view/dashboard";
import ShoppingLayout from "./components/shopping-view/layout";
import NotFound from "./pages/not-found/NotFound";
import ShopHome from "./pages/shopping-view/home";
import ShopCheckout from "./pages/shopping-view/checkout";
import ShopListing from "./pages/shopping-view/listing";
import ShopAccount from "./pages/shopping-view/account";
import CheckAuth from "./components/common/check-auth";
import UnAuthPage from "./pages/unauth-page";

function App() {
  const isAuthenticated=false;
  const user=null;
  return (
    <>
      <div className="flex flex-col overflow-hidden bg-white">
        {/**render common components here  */} 
        <Routes>
          <Route path="/auth" element={<CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AuthLayout />
          </CheckAuth>}>
            <Route path="login" element={<AuthLogin />} />
            <Route path="register" element={<AuthRegister />} />
          </Route>
          <Route path="/admin" element={<CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AdminLayout/>
          </CheckAuth>}>
          <Route path="orders" element={<AdminOrder/>}/>
          <Route path="products" element={<AdminProduct/>}/>
          <Route path="features" element={<AdminFeatures/>}/>
          <Route path="dashboard" element={<AdminDashBoard/>}/> 
          </Route>
          <Route path="/shop" element={<CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <ShoppingLayout/>
          </CheckAuth>}>
          <Route path="home" element={<ShopHome/>}/>
          <Route path="checkout" element={<ShopCheckout/>}/>
          <Route path="listing" element={<ShopListing/>}/>
          <Route path="account" element={<ShopAccount/>}/> 
          </Route>
          <Route path="*" element={<NotFound/>}/>
          <Route path="/unauth-page" element={<UnAuthPage/>}/>
        </Routes>
      </div>
    </>
  );
}

export default App;
