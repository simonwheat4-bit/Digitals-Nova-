import React from 'react';
import { getBusinessSector } from '../utils/businessTypes.js';
import RestaurantAdminView from './admin/RestaurantAdminView.jsx';
import RetailAdminView from './admin/RetailAdminView.jsx';
import PharmacyAdminView from './admin/PharmacyAdminView.jsx';
import ClinicAdminView from './admin/ClinicAdminView.jsx';
import RestaurantStaffView from './staff/RestaurantStaffView.jsx';
import RetailStaffView from './staff/RetailStaffView.jsx';
import PharmacyStaffView from './staff/PharmacyStaffView.jsx';
import ClinicStaffView from './staff/ClinicStaffView.jsx';

export default function PortalShell(props) {
  const { tenant, activeRole } = props;
  const sector = getBusinessSector(tenant);
  const roleUpper = String(activeRole || 'STAFF').toUpperCase();
  const isStaff = roleUpper === 'STAFF';

  if (isStaff) {
    if (sector === 'RESTAURANT') return <RestaurantStaffView {...props} />;
    if (sector === 'PHARMACY') return <PharmacyStaffView {...props} />;
    if (sector === 'CLINIC_HMS') return <ClinicStaffView {...props} />;
    return <RetailStaffView {...props} />;
  }

  if (sector === 'RESTAURANT') return <RestaurantAdminView {...props} />;
  if (sector === 'PHARMACY') return <PharmacyAdminView {...props} />;
  if (sector === 'CLINIC_HMS') return <ClinicAdminView {...props} />;
  return <RetailAdminView {...props} />;
}
