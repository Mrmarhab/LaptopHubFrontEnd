import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/app/routePaths';
import { STORE_ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE } from '@/shared/config/constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-on-navy border-t border-navy-subtle mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="text-xl font-bold tracking-tight">
            <span className="text-on-navy">LapTop</span>
            <span className="text-primary">Hub</span>
          </span>
          <p className="text-sm text-on-navy-subtle/75">
            Find the right laptop. Power your potential.
          </p>
          <p className="text-sm text-on-navy-subtle/70">
            {STORE_ADDRESS}
            <br />
            {SUPPORT_EMAIL} • {SUPPORT_PHONE}
          </p>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2">
          <h4 className="text-sm font-semibold text-on-navy mb-1">Storefront</h4>
          <Link to={ROUTE_PATHS.products} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            All Laptops
          </Link>
          <Link
            to={`${ROUTE_PATHS.products}?purpose=Gaming`}
            className="text-sm text-on-navy-subtle/75 hover:text-on-navy"
          >
            Gaming
          </Link>
          <Link
            to={`${ROUTE_PATHS.products}?purpose=Business`}
            className="text-sm text-on-navy-subtle/75 hover:text-on-navy"
          >
            Business
          </Link>
          <Link to={ROUTE_PATHS.compare} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Compare
          </Link>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2">
          <h4 className="text-sm font-semibold text-on-navy mb-1">Customer Support</h4>
          <Link to={ROUTE_PATHS.about} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            About Us
          </Link>
          <Link to={ROUTE_PATHS.contact} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Contact Us
          </Link>
          <Link to={ROUTE_PATHS.warranty} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Warranty Information
          </Link>
          <Link to={ROUTE_PATHS.accountOrders} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Track Your Order
          </Link>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2">
          <h4 className="text-sm font-semibold text-on-navy mb-1">Policies & Portals</h4>
          <Link to={ROUTE_PATHS.deliveryPolicy} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Delivery Policy
          </Link>
          <Link to={ROUTE_PATHS.returnPolicy} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Return Policy
          </Link>
          <Link to={ROUTE_PATHS.privacyPolicy} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Privacy Policy
          </Link>
          <Link to={ROUTE_PATHS.terms} className="text-sm text-on-navy-subtle/75 hover:text-on-navy">
            Terms & Conditions
          </Link>
          <Link to={ROUTE_PATHS.admin} className="text-sm text-primary hover:underline">
            Admin Console
          </Link>
          <Link to={ROUTE_PATHS.delivery} className="text-sm text-primary hover:underline">
            Delivery Portal
          </Link>
        </div>
      </div>

      <div className="border-t border-navy-subtle py-4 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-on-navy-subtle/60">
          <span>© 2026 LapTopHub Sri Lanka. All rights reserved.</span>
          <span>All prices in LKR (Rs.), tax inclusive. Cash on Delivery only.</span>
        </div>
      </div>
    </footer>
  );
};
