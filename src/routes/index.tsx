import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ProtectedRoute } from './protected-route';

// Layouts
import { WholesaleLayout } from '@/layouts/wholesale-layout';
import { RetailLayout } from '@/layouts/retail-layout';
import { SalesmanLayout } from '@/layouts/salesman-layout';
import { CustomerLayout } from '@/layouts/customer-layout';

// Auth Pages
import { LoginPage } from '@/features/auth/pages/login-page';

// Dashboards (eagerly loaded for fast initial paint)
import { WholesaleDashboardPage } from '@/features/wholesale/pages/dashboard-page';
import { RetailDashboardPage } from '@/features/retail/pages/dashboard-page';
import { SalesmanDashboardPage } from '@/features/salesman/pages/dashboard-page';
import { CustomerHomePage } from '@/features/customer/pages/home-page';

// Placeholder for routes not yet built
import { PlaceholderPage } from '@/components/placeholder-page';

// Loading fallback
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-3 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* =============================================
            WHOLESALE ROUTES
            ============================================= */}
        <Route
          path="/wholesale"
          element={
            <ProtectedRoute allowedInterfaces={['wholesale']}>
              <WholesaleLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<WholesaleDashboardPage />} />
          <Route path="orders" element={<PlaceholderPage title="Orders Management" />} />
          <Route path="orders/:id" element={<PlaceholderPage title="Order Detail" />} />
          <Route path="purchases" element={<PlaceholderPage title="Purchase Orders" />} />
          <Route path="purchases/create" element={<PlaceholderPage title="Create Purchase Order" />} />
          <Route path="purchases/:id" element={<PlaceholderPage title="Purchase Detail" />} />
          <Route path="sales" element={<PlaceholderPage title="Sales Management" />} />
          <Route path="sales/create" element={<PlaceholderPage title="Create Sale" />} />
          <Route path="sales/:id" element={<PlaceholderPage title="Sale Detail" />} />
          <Route path="inventory" element={<PlaceholderPage title="Inventory Management" />} />
          <Route path="inventory/:id" element={<PlaceholderPage title="Product Detail" />} />
          <Route path="batch-management" element={<PlaceholderPage title="Batch Management" />} />
          <Route path="expiry-management" element={<PlaceholderPage title="Expiry Management" />} />
          <Route path="retailers" element={<PlaceholderPage title="Retailer Management" />} />
          <Route path="retailers/:id" element={<PlaceholderPage title="Retailer Detail" />} />
          <Route path="manufacturers" element={<PlaceholderPage title="Manufacturers" />} />
          <Route path="super-distributors" element={<PlaceholderPage title="Super Distributors" />} />
          <Route path="salesmen" element={<PlaceholderPage title="Salesman Management" />} />
          <Route path="salesmen/:id" element={<PlaceholderPage title="Salesman Detail" />} />
          <Route path="deliveries" element={<PlaceholderPage title="Delivery Management" />} />
          <Route path="deliveries/:id" element={<PlaceholderPage title="Delivery Detail" />} />
          <Route path="gps-tracking" element={<PlaceholderPage title="GPS Tracking" />} />
          <Route path="payments" element={<PlaceholderPage title="Payment Management" />} />
          <Route path="invoices" element={<PlaceholderPage title="Invoices" />} />
          <Route path="invoices/:id" element={<PlaceholderPage title="Invoice Detail" />} />
          <Route path="reports" element={<PlaceholderPage title="Reports" />} />
          <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />
          <Route path="users" element={<PlaceholderPage title="Users & Roles" />} />
          <Route path="roles" element={<PlaceholderPage title="Role Management" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
        </Route>

        {/* =============================================
            RETAIL ROUTES
            ============================================= */}
        <Route
          path="/retail"
          element={
            <ProtectedRoute allowedInterfaces={['retail']}>
              <RetailLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<RetailDashboardPage />} />
          <Route path="orders" element={<PlaceholderPage title="Customer Orders" />} />
          <Route path="orders/:id" element={<PlaceholderPage title="Order Detail" />} />
          <Route path="purchases" element={<PlaceholderPage title="Wholesale Purchases" />} />
          <Route path="purchases/create" element={<PlaceholderPage title="Create Purchase Order" />} />
          <Route path="purchases/:id" element={<PlaceholderPage title="Purchase Detail" />} />
          <Route path="sales" element={<PlaceholderPage title="Sales" />} />
          <Route path="sales/create" element={<PlaceholderPage title="Create Sale" />} />
          <Route path="inventory" element={<PlaceholderPage title="Inventory" />} />
          <Route path="batch-management" element={<PlaceholderPage title="Batch Management" />} />
          <Route path="expiry-management" element={<PlaceholderPage title="Expiry Management" />} />
          <Route path="customers" element={<PlaceholderPage title="Customer Management" />} />
          <Route path="customers/:id" element={<PlaceholderPage title="Customer Detail" />} />
          <Route path="invoices" element={<PlaceholderPage title="Invoices" />} />
          <Route path="payments" element={<PlaceholderPage title="Payments" />} />
          <Route path="prescriptions" element={<PlaceholderPage title="Prescriptions" />} />
          <Route path="deliveries" element={<PlaceholderPage title="Deliveries" />} />
          <Route path="gps-tracking" element={<PlaceholderPage title="GPS Map" />} />
          <Route path="reports" element={<PlaceholderPage title="Reports" />} />
          <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />
          <Route path="profile" element={<PlaceholderPage title="Profile" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
        </Route>

        {/* =============================================
            SALESMAN ROUTES
            ============================================= */}
        <Route
          path="/salesman"
          element={
            <ProtectedRoute allowedInterfaces={['salesman']}>
              <SalesmanLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<SalesmanDashboardPage />} />
          <Route path="retailers" element={<PlaceholderPage title="My Retailers" />} />
          <Route path="retailers/:id" element={<PlaceholderPage title="Retailer Visit" />} />
          <Route path="new-order" element={<PlaceholderPage title="New Order" />} />
          <Route path="order-summary" element={<PlaceholderPage title="Order Summary" />} />
          <Route path="orders" element={<PlaceholderPage title="My Orders" />} />
          <Route path="orders/:id" element={<PlaceholderPage title="Order Detail" />} />
          <Route path="map" element={<PlaceholderPage title="Map" />} />
          <Route path="profile" element={<PlaceholderPage title="Profile" />} />
        </Route>

        {/* =============================================
            CUSTOMER ROUTES
            ============================================= */}
        <Route
          path="/customer"
          element={
            <ProtectedRoute allowedInterfaces={['customer']}>
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<CustomerHomePage />} />
          <Route path="search" element={<PlaceholderPage title="Search Medicines" />} />
          <Route path="medicine/:id" element={<PlaceholderPage title="Medicine Detail" />} />
          <Route path="stores" element={<PlaceholderPage title="Medical Stores" />} />
          <Route path="stores/:id" element={<PlaceholderPage title="Store Detail" />} />
          <Route path="cart" element={<PlaceholderPage title="Cart" />} />
          <Route path="checkout" element={<PlaceholderPage title="Checkout" />} />
          <Route path="orders" element={<PlaceholderPage title="My Orders" />} />
          <Route path="orders/:id" element={<PlaceholderPage title="Order Detail" />} />
          <Route path="prescriptions" element={<PlaceholderPage title="My Prescriptions" />} />
          <Route path="map" element={<PlaceholderPage title="Delivery Map" />} />
          <Route path="profile" element={<PlaceholderPage title="My Profile" />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
