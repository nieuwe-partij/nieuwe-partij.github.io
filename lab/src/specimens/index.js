/* Overzicht van alle specimens: de governancepagina en de tests lezen hun meta. */
import { meta as PrincipleCard } from './principles/principle-card.js';
import { meta as CivicSignal } from './signals/civic-signal.js';
import { meta as TensionCompass } from './tensions/tension-compass.js';
import { meta as MediationTriangle } from './mediation/mediation-triangle.js';
import { meta as PolicyProposal } from './proposals/policy-proposal.js';
import { meta as EvidenceReference } from './evidence/evidence-reference.js';
import { meta as BudgetFlow } from './budgets/budget-flow.js';
import { meta as PromiseTracker } from './promises/promise-tracker.js';
import { meta as GovernanceObserver } from './governance/governance-observer.js';

export const SPECIMENS = [PrincipleCard, CivicSignal, TensionCompass, MediationTriangle, PolicyProposal, EvidenceReference, BudgetFlow, PromiseTracker, GovernanceObserver];
