import './enterprise-superadmin.css';
import '../pos12/pos12.css';
import EnterpriseSidebar from './EnterpriseSidebar.jsx';
import EnterpriseHeader from './EnterpriseHeader.jsx';
import EnterpriseSuperAdmin from './EnterpriseSuperAdmin.jsx';
import PortalShell from '../pos12/PortalShell.jsx';
import PortalAuthModal from '../pos12/PortalAuthModal.jsx';
import {
  SUPERADMIN_GROUPS,
  SUPERADMIN_FLAT_ITEMS,
  SUPERADMIN_PAGE_BY_ID,
  OLD_TO_NEW_NAV_MAP,
  resolveSuperAdminPath,
  resolveLegacyNavigationEvent,
  getBreadcrumbForPage
} from './navigationConfig.js';

if (typeof window !== 'undefined') {
  window.__DN_ENTERPRISE_UI = {
    EnterpriseSidebar,
    EnterpriseHeader,
    EnterpriseSuperAdmin,
    PortalShell,
    PortalAuthModal,
    SUPERADMIN_GROUPS,
    SUPERADMIN_FLAT_ITEMS,
    SUPERADMIN_PAGE_BY_ID,
    OLD_TO_NEW_NAV_MAP,
    resolveSuperAdminPath,
    resolveLegacyNavigationEvent,
    getBreadcrumbForPage
  };
}

export {
  EnterpriseSidebar,
  EnterpriseHeader,
  EnterpriseSuperAdmin,
  PortalShell,
  PortalAuthModal,
  SUPERADMIN_GROUPS,
  SUPERADMIN_FLAT_ITEMS,
  SUPERADMIN_PAGE_BY_ID,
  OLD_TO_NEW_NAV_MAP,
  resolveSuperAdminPath,
  resolveLegacyNavigationEvent,
  getBreadcrumbForPage
};
