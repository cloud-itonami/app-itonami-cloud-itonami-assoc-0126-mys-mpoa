export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-0126-mys-mpoa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-01-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mysmpoaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc0126MysMp" as const;
export const ONTOLOGY_DISPLAY_NAME = "MPOA Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only reference ontology cataloging Malaysian Palm Oil Association (MPOA) self-regulatory rules, compliance facts, and industry governance artifacts aligned to ISIC 0126." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mys-mpoa-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MpoaAssociation": "entityId",
  "IndustryRule": "entityId",
  "ComplianceFact": "entityId",
  "MunicipalityRecord": "entityId",
  "CountryRecord": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "entityId"
  },
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-municipality-reference": {
    "objectType": "MunicipalityRecord",
    "primaryKey": "entityId"
  },
  "refresh-country-record": {
    "objectType": "CountryRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
