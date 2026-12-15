export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4671" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-467-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fuelwholesaleisic4671" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4671" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wholesale Fuel Trading Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4671 wholesale of solid, liquid and gaseous fuels covering order intake, counterparty diligence, sanctions screening, excise verification, delivery dispatch, and invoice settle" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fuel-wholesale-isic-4671-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FuelOrder": "entityId",
  "CounterpartyProfile": "entityId",
  "DeliveryDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "RegulatoryVerification": "entityId",
  "TradingGovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-fuel-order": {
    "objectType": "FuelOrder",
    "primaryKey": "entityId"
  },
  "dispatch-bulk-delivery": {
    "objectType": "DeliveryDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "screen-counterparty": {
    "objectType": "CounterpartyProfile",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "TradingGovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
