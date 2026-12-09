import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { AccountLayout } from '@/layouts/AccountLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { DeliveryLayout } from '@/layouts/DeliveryLayout';
import { StorefrontLayout } from '@/layouts/StorefrontLayout';
import { NotFoundPage } from './errors/NotFoundPage';
import { RouteErrorPage } from './errors/RouteErrorPage';
import { GuestOnly } from './guards/GuestOnly';
import { RequireAuth } from './guards/RequireAuth';
import { RequireRole } from './guards/RequireRole';
import { RequireVerifiedPhone } from './guards/RequireVerifiedPhone';

const HomePage = lazy(() => import('@/features/home/pages/HomePage'));
const ProductListPage = lazy(() => import('@/features/catalogue/pages/ProductListPage'));
const ProductDetailPage = lazy(() => import('@/features/catalogue/pages/ProductDetailPage'));
const ComparePage = lazy(() => import('@/features/comparison/pages/ComparePage'));

const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/features/auth/pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage'));
const VerifyPhonePage = lazy(() => import('@/features/auth/pages/VerifyPhonePage'));

const CartPage = lazy(() => import('@/features/cart/pages/CartPage'));
const CheckoutPage = lazy(() => import('@/features/checkout/pages/CheckoutPage'));
const OrderSuccessPage = lazy(() => import('@/features/checkout/pages/OrderSuccessPage'));

const ProfilePage = lazy(() => import('@/features/account/pages/ProfilePage'));
const AddressesPage = lazy(() => import('@/features/account/pages/AddressesPage'));
const MyOrdersPage = lazy(() => import('@/features/orders/pages/MyOrdersPage'));
const OrderDetailPage = lazy(() => import('@/features/orders/pages/OrderDetailPage'));
const MyReturnsPage = lazy(() => import('@/features/returns/pages/MyReturnsPage'));
const ReturnRequestPage = lazy(() => import('@/features/returns/pages/ReturnRequestPage'));
const ReturnDetailPage = lazy(() => import('@/features/returns/pages/ReturnDetailPage'));

const AboutPage = lazy(() =>
  import('@/features/info/pages/InfoPages').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('@/features/info/pages/InfoPages').then((m) => ({ default: m.ContactPage }))
);
const WarrantyPage = lazy(() =>
  import('@/features/info/pages/InfoPages').then((m) => ({ default: m.WarrantyPage }))
);
const DeliveryPolicyPage = lazy(() =>
  import('@/features/info/pages/InfoPages').then((m) => ({ default: m.DeliveryPolicyPage }))
);
const ReturnPolicyPage = lazy(() =>
  import('@/features/info/pages/InfoPages').then((m) => ({ default: m.ReturnPolicyPage }))
);
const PrivacyPage = lazy(() =>
  import('@/features/info/pages/InfoPages').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('@/features/info/pages/InfoPages').then((m) => ({ default: m.TermsPage }))
);

const AdminDashboardPage = lazy(() => import('@/features/admin-dashboard/pages/AdminDashboardPage'));
const AdminProductsPage = lazy(() => import('@/features/admin-products/pages/AdminProductsPage'));
const CreateProductPage = lazy(() =>
  import('@/features/admin-products/pages/ProductUpsertPages').then((m) => ({
    default: m.CreateProductPage,
  }))
);
const EditProductPage = lazy(() =>
  import('@/features/admin-products/pages/ProductUpsertPages').then((m) => ({
    default: m.EditProductPage,
  }))
);
const AdminBrandsPage = lazy(() => import('@/features/admin-products/pages/AdminBrandsPage'));

const InventoryPage = lazy(() =>
  import('@/features/admin-inventory/pages/InventoryPages').then((m) => ({
    default: m.InventoryPage,
  }))
);
const SerialNumbersPage = lazy(() =>
  import('@/features/admin-inventory/pages/InventoryPages').then((m) => ({
    default: m.SerialNumbersPage,
  }))
);
const StockMovementPage = lazy(() =>
  import('@/features/admin-inventory/pages/InventoryPages').then((m) => ({
    default: m.StockMovementPage,
  }))
);

const AdminOrdersPage = lazy(() =>
  import('@/features/admin-orders/pages/AdminOrdersPages').then((m) => ({
    default: m.AdminOrdersPage,
  }))
);
const AdminOrderDetailPage = lazy(() =>
  import('@/features/admin-orders/pages/AdminOrdersPages').then((m) => ({
    default: m.AdminOrderDetailPage,
  }))
);

const AdminDeliveriesPage = lazy(() =>
  import('@/features/admin-delivery/pages/AdminDeliveryPages').then((m) => ({
    default: m.AdminDeliveriesPage,
  }))
);
const DeliveryChargesPage = lazy(() =>
  import('@/features/admin-delivery/pages/AdminDeliveryPages').then((m) => ({
    default: m.DeliveryChargesPage,
  }))
);

const AdminCustomersPage = lazy(() =>
  import('@/features/admin-customers/pages/AdminCustomersPages').then((m) => ({
    default: m.AdminCustomersPage,
  }))
);
const AdminCustomerDetailPage = lazy(() =>
  import('@/features/admin-customers/pages/AdminCustomersPages').then((m) => ({
    default: m.AdminCustomerDetailPage,
  }))
);
const AdminStaffPage = lazy(() => import('@/features/admin-staff/pages/AdminStaffPage'));

const AdminReturnsPage = lazy(() =>
  import('@/features/admin-returns/pages/AdminReturnsPages').then((m) => ({
    default: m.AdminReturnsPage,
  }))
);
const AdminReturnDetailPage = lazy(() =>
  import('@/features/admin-returns/pages/AdminReturnsPages').then((m) => ({
    default: m.AdminReturnDetailPage,
  }))
);
const AdminRefundsPage = lazy(() =>
  import('@/features/admin-returns/pages/AdminReturnsPages').then((m) => ({
    default: m.AdminRefundsPage,
  }))
);

const ReportsPage = lazy(() => import('@/features/admin-reports/pages/ReportsPage'));
const AuditLogsPage = lazy(() => import('@/features/admin-audit/pages/AuditLogsPage'));
const AdminSettingsPage = lazy(() =>
  import('@/features/admin-settings/pages/AdminSettingsPages').then((m) => ({
    default: m.AdminSettingsPage,
  }))
);
const AdminSecurityPage = lazy(() =>
  import('@/features/admin-settings/pages/AdminSettingsPages').then((m) => ({
    default: m.AdminSecurityPage,
  }))
);

const AssignedDeliveriesPage = lazy(() =>
  import('@/features/delivery/pages/AssignedDeliveriesPage')
);
const DeliveryDetailPage = lazy(() => import('@/features/delivery/pages/DeliveryDetailPage'));

export const router = createBrowserRouter([
  {
    element: <StorefrontLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { path: ROUTE_PATHS.home, element: <HomePage /> },
      { path: ROUTE_PATHS.products, element: <ProductListPage /> },
      { path: ROUTE_PATHS.productDetail(), element: <ProductDetailPage /> },
      { path: ROUTE_PATHS.compare, element: <ComparePage /> },

      { path: ROUTE_PATHS.about, element: <AboutPage /> },
      { path: ROUTE_PATHS.contact, element: <ContactPage /> },
      { path: ROUTE_PATHS.warranty, element: <WarrantyPage /> },
      { path: ROUTE_PATHS.deliveryPolicy, element: <DeliveryPolicyPage /> },
      { path: ROUTE_PATHS.returnPolicy, element: <ReturnPolicyPage /> },
      { path: ROUTE_PATHS.privacyPolicy, element: <PrivacyPage /> },
      { path: ROUTE_PATHS.terms, element: <TermsPage /> },

      {
        element: <RequireAuth />,
        children: [
          { path: ROUTE_PATHS.cart, element: <CartPage /> },
          { path: ROUTE_PATHS.orderSuccess(), element: <OrderSuccessPage /> },
        ],
      },
      {
        element: <RequireVerifiedPhone />,
        children: [{ path: ROUTE_PATHS.checkout, element: <CheckoutPage /> }],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <GuestOnly />,
        children: [
          { path: ROUTE_PATHS.login, element: <LoginPage /> },
          { path: ROUTE_PATHS.register, element: <RegisterPage /> },
        ],
      },
      { path: ROUTE_PATHS.forgotPassword, element: <ForgotPasswordPage /> },
      { path: ROUTE_PATHS.resetPassword, element: <ResetPasswordPage /> },
      {
        element: <RequireAuth />,
        children: [{ path: ROUTE_PATHS.verifyPhone, element: <VerifyPhonePage /> }],
      },
    ],
  },
  {
    element: <RequireAuth />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <AccountLayout />,
        children: [
          { path: ROUTE_PATHS.accountProfile, element: <ProfilePage /> },
          { path: ROUTE_PATHS.accountAddresses, element: <AddressesPage /> },
          { path: ROUTE_PATHS.accountOrders, element: <MyOrdersPage /> },
          { path: ROUTE_PATHS.accountOrderDetail(), element: <OrderDetailPage /> },
          { path: ROUTE_PATHS.accountReturns, element: <MyReturnsPage /> },
          { path: ROUTE_PATHS.accountReturnNew(), element: <ReturnRequestPage /> },
          { path: ROUTE_PATHS.accountReturnDetail(), element: <ReturnDetailPage /> },
        ],
      },
    ],
  },
  {
    element: <RequireRole allowedRoles={['ADMIN']} />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: ROUTE_PATHS.admin, element: <AdminDashboardPage /> },
          { path: ROUTE_PATHS.adminProducts, element: <AdminProductsPage /> },
          { path: ROUTE_PATHS.adminProductsNew, element: <CreateProductPage /> },
          { path: ROUTE_PATHS.adminProductsEdit(), element: <EditProductPage /> },
          { path: ROUTE_PATHS.adminBrands, element: <AdminBrandsPage /> },
          { path: ROUTE_PATHS.adminInventory, element: <InventoryPage /> },
          { path: ROUTE_PATHS.adminSerials, element: <SerialNumbersPage /> },
          { path: ROUTE_PATHS.adminMovements, element: <StockMovementPage /> },
          { path: ROUTE_PATHS.adminOrders, element: <AdminOrdersPage /> },
          { path: ROUTE_PATHS.adminOrderDetail(), element: <AdminOrderDetailPage /> },
          { path: ROUTE_PATHS.adminDeliveries, element: <AdminDeliveriesPage /> },
          { path: ROUTE_PATHS.adminDeliveryCharges, element: <DeliveryChargesPage /> },
          { path: ROUTE_PATHS.adminCustomers, element: <AdminCustomersPage /> },
          { path: ROUTE_PATHS.adminCustomerDetail(), element: <AdminCustomerDetailPage /> },
          { path: ROUTE_PATHS.adminStaff, element: <AdminStaffPage /> },
          { path: ROUTE_PATHS.adminReturns, element: <AdminReturnsPage /> },
          { path: ROUTE_PATHS.adminReturnDetail(), element: <AdminReturnDetailPage /> },
          { path: ROUTE_PATHS.adminRefunds, element: <AdminRefundsPage /> },
          { path: ROUTE_PATHS.adminReports, element: <ReportsPage /> },
          { path: ROUTE_PATHS.adminAudit, element: <AuditLogsPage /> },
          { path: ROUTE_PATHS.adminSettings, element: <AdminSettingsPage /> },
          { path: ROUTE_PATHS.adminSecurity, element: <AdminSecurityPage /> },
        ],
      },
    ],
  },
  {
    element: <RequireRole allowedRoles={['ADMIN', 'DELIVERY']} />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <DeliveryLayout />,
        children: [
          { path: ROUTE_PATHS.delivery, element: <AssignedDeliveriesPage /> },
          { path: ROUTE_PATHS.deliveryDetail(), element: <DeliveryDetailPage /> },
        ],
      },
    ],
  },
]);
