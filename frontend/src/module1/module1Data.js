import UnderstandingAuthorizationLesson from './UnderstandingAuthorization.jsx'
import WarrantsAndOrdersLesson from './WarrantsAndOrders.jsx'
import ScopeOfAuthorityLesson from './ScopeOfAuthority.jsx'
import JurisdictionLesson from './Jurisdiction.jsx'
import PrivacyDataProtectionLesson from './PrivacyDataProtection.jsx'
import VerifyingAuthorizationLesson from './VerifyingAuthorization.jsx'
import {
  UNDERSTANDING_QUICK_CHECK,
  WARRANTS_QUICK_CHECK,
  SCOPE_QUICK_CHECK,
  JURISDICTION_QUICK_CHECK,
  PRIVACY_QUICK_CHECK,
  VERIFYING_QUICK_CHECK,
} from './module1QuickChecks.js'

export const legalModule = {
  id: 'legal',
  title: 'Legal Authorization',
  area: 'legal_authorization',
  summary: 'placeholder.',
  submodules: [
    {
      id: 'understanding-legal-authorization',
      title: 'Understanding Legal Authorization',
      page: UnderstandingAuthorizationLesson,
      check: UNDERSTANDING_QUICK_CHECK,
    },
    {
      id: 'legal-warrants',
      title: 'Search Warrants and Court Orders',
      page: WarrantsAndOrdersLesson,
      check: WARRANTS_QUICK_CHECK,
    },
    {
      id: 'legal-authority',
      title: 'Scope of Authority',
      page: ScopeOfAuthorityLesson,
      check: SCOPE_QUICK_CHECK,
    },
    {
      id: 'legal-jurisdiction',
      title: 'Jurisdiction and Legal Boundaries',
      page: JurisdictionLesson,
      check: JURISDICTION_QUICK_CHECK,
    },
    {
      id: 'legal-pdpa',
      title: 'Privacy and Data Protection',
      page: PrivacyDataProtectionLesson,
      check: PRIVACY_QUICK_CHECK,
    },
    {
      id: 'legal-authorization',
      title: 'Verifying and Documenting Authorization',
      page: VerifyingAuthorizationLesson,
      check: VERIFYING_QUICK_CHECK,
    },
    { id: 'legal-quiz', title: 'Knowledge check', type: 'quiz' },
  ],
}
