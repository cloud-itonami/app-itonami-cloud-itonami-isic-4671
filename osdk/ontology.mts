import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4671 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFuelOrder = defineObject({
  apiName: "FuelOrder",
  displayName: "Fuel Order",
  pluralDisplayName: "Fuel Orders",
  description: "A bulk fuel purchase order received by the wholesale trader, specifying fuel type, volume, delivery window, and pricing terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    fuelType: str(),
    volumeLitres: dbl(),
    unitPricePerLitre: dbl(),
    requestedDeliveryDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyProfile = defineObject({
  apiName: "CounterpartyProfile",
  displayName: "Counterparty Profile",
  pluralDisplayName: "Counterparty Profiles",
  description: "A registered trading counterparty with credit, sanctions, and regulatory standing data used in pre-trade diligence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalEntityName: str(),
    jurisdictionCode: str(),
    creditScore: int(),
    sanctionsScreeningPassed: bool(),
    exciseRegistrationNumber: str(),
    lastScreeningDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryDispatch = defineObject({
  apiName: "DeliveryDispatch",
  displayName: "Delivery Dispatch",
  pluralDisplayName: "Delivery Dispatchs",
  description: "A scheduled bulk fuel delivery event linking an approved order to a physical dispatch from the trader's supply point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchReference: str(),
    originFacility: str(),
    destinationFacility: str(),
    transportMode: str(),
    scheduledDeparture: ts(),
    actualArrival: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "A financial settlement record for a completed fuel delivery, including excise duties, taxes, and payment terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    grossAmount: dbl(),
    exciseDutyAmount: dbl(),
    netAmount: dbl(),
    paymentDueDate: ts(),
    isPaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryVerification = defineObject({
  apiName: "RegulatoryVerification",
  displayName: "Regulatory Verification",
  pluralDisplayName: "Regulatory Verifications",
  description: "A per-jurisdiction regulatory check record covering sanctions screening, excise compliance, and contract-on-file verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationType: str(),
    jurisdictionCode: str(),
    result: str(),
    findingsSummary: str(),
    verifiedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradingGovernorPolicy = defineObject({
  apiName: "TradingGovernorPolicy",
  displayName: "Trading Governor Policy",
  pluralDisplayName: "Trading Governor Policys",
  description: "A governance policy record defining the rules and thresholds enforced by the Fuel Trading Governor for counterparty and trade approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    minCreditScore: int(),
    maxExposurePerCounterparty: dbl(),
    requiresSanctionsScreening: bool(),
    requiresExciseVerification: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderToCounterparty = defineLink({
  apiName: "orderToCounterparty",
  one: {
    object: objFuelOrder,
    metadata: {
      apiName: "counterparty",
      displayName: "counterparty",
      pluralDisplayName: "counterparty",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterpartyProfile,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderToDelivery = defineLink({
  apiName: "orderToDelivery",
  one: {
    object: objFuelOrder,
    metadata: {
      apiName: "delivery",
      displayName: "delivery",
      pluralDisplayName: "delivery",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryDispatch,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryToInvoice = defineLink({
  apiName: "deliveryToInvoice",
  one: {
    object: objDeliveryDispatch,
    metadata: {
      apiName: "invoice",
      displayName: "invoice",
      pluralDisplayName: "invoice",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "deliveries",
      displayName: "deliveries",
      pluralDisplayName: "deliveries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCounterpartyToVerification = defineLink({
  apiName: "counterpartyToVerification",
  one: {
    object: objCounterpartyProfile,
    metadata: {
      apiName: "verification",
      displayName: "verification",
      pluralDisplayName: "verification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryVerification,
    metadata: {
      apiName: "counterparties",
      displayName: "counterparties",
      pluralDisplayName: "counterparties",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyToGovernorCheck = defineLink({
  apiName: "policyToGovernorCheck",
  one: {
    object: objTradingGovernorPolicy,
    metadata: {
      apiName: "verification",
      displayName: "verification",
      pluralDisplayName: "verification",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryVerification,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveFuelOrder = defineCreateObjectAction({
  objectType: objFuelOrder,
  apiName: "approve-fuel-order",
  displayName: "Approve Fuel Order",
  description: "Approves a fuel order after the trading governor validates counterparty credit, sanctions screening, and excise compliance against active governance policies.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    fuelType: reqStr(),
    volumeLitres: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchBulkDelivery = defineCreateObjectAction({
  objectType: objDeliveryDispatch,
  apiName: "dispatch-bulk-delivery",
  displayName: "Dispatch Bulk Delivery",
  description: "Creates and schedules a bulk fuel delivery dispatch from an approved order, assigning origin and destination facilities and transport mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchReference: reqStr(),
    originFacility: reqStr(),
    destinationFacility: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Issues and settles an invoice for a completed delivery, calculating excise duties and net amounts per jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    grossAmount: reqDbl(),
    exciseDutyAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCounterparty = defineCreateObjectAction({
  objectType: objCounterpartyProfile,
  apiName: "screen-counterparty",
  displayName: "Screen Counterparty",
  description: "Runs sanctions screening, credit assessment, and excise registration verification for a counterparty profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalEntityName: reqStr(),
    jurisdictionCode: reqStr(),
    creditScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objTradingGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Updates trading governor policy thresholds including minimum credit score, maximum exposure, and mandatory verification requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    minCreditScore: reqInt(),
    maxExposurePerCounterparty: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
