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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-0126-mys-mpoa under ADR-2608130100 and ADR-0093.",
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

export const objMpoaAssociation = defineObject({
  apiName: "MpoaAssociation",
  displayName: "MPOA Association Record",
  pluralDisplayName: "MPOA Association Records",
  description: "Core entity representing the Malaysian Palm Oil Association as a self-regulatory industry body.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    associationName: str(),
    iso3166Code: str(),
    isicCode: str(),
    foundedYear: int(),
    governorType: str(),
    licenseType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Self-Regulatory Rule",
  pluralDisplayName: "Industry Self-Regulatory Rules",
  description: "A specific self-regulatory rule or standard published by MPOA for palm oil industry participants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact Record",
  pluralDisplayName: "Compliance Fact Records",
  description: "An individually verified compliance fact within the MPOA regulatory framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factStatement: str(),
    verificationMethod: str(),
    verificationDate: ts(),
    confidenceScore: dbl(),
    relatedRuleCode: str(),
    isAuditLedgerEntry: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMunicipalityRecord = defineObject({
  apiName: "MunicipalityRecord",
  displayName: "Municipality Reference",
  pluralDisplayName: "Municipality References",
  description: "Municipality-level reference data linked to MPOA operations, specifically Kuala Lumpur.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    municipalityName: str(),
    iso3166Subdivision: str(),
    populationEstimate: int(),
    isCapitalCity: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCountryRecord = defineObject({
  apiName: "CountryRecord",
  displayName: "Country Reference",
  pluralDisplayName: "Country References",
  description: "Country-level ISO 3166 reference data for Malaysia aligned with MPOA scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryName: str(),
    iso3166Alpha3: str(),
    iso3166Alpha2: str(),
    iso3166Numeric: int(),
    regionName: str(),
    isPalmOilProducer: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit trail entry recording changes or verifications in the compliance fact federation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryTimestamp: ts(),
    actionType: str(),
    actorId: str(),
    targetEntityId: str(),
    previousStateHash: str(),
    newStateHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMpoaHasIndustryRule = defineLink({
  apiName: "mpoaHasIndustryRule",
  one: {
    object: objMpoaAssociation,
    metadata: {
      apiName: "industryRules",
      displayName: "industryRules",
      pluralDisplayName: "industryRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "governingAssociation",
      displayName: "governingAssociation",
      pluralDisplayName: "governingAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndustryRuleHasComplianceFact = defineLink({
  apiName: "industryRuleHasComplianceFact",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "complianceFacts",
      displayName: "complianceFacts",
      pluralDisplayName: "complianceFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "relatedRule",
      displayName: "relatedRule",
      pluralDisplayName: "relatedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMpoaOperatesInMunicipality = defineLink({
  apiName: "mpoaOperatesInMunicipality",
  one: {
    object: objMpoaAssociation,
    metadata: {
      apiName: "municipalityRecords",
      displayName: "municipalityRecords",
      pluralDisplayName: "municipalityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMunicipalityRecord,
    metadata: {
      apiName: "operatingAssociation",
      displayName: "operatingAssociation",
      pluralDisplayName: "operatingAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMpoaRegisteredInCountry = defineLink({
  apiName: "mpoaRegisteredInCountry",
  one: {
    object: objMpoaAssociation,
    metadata: {
      apiName: "countryRecords",
      displayName: "countryRecords",
      pluralDisplayName: "countryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCountryRecord,
    metadata: {
      apiName: "registeredAssociation",
      displayName: "registeredAssociation",
      pluralDisplayName: "registeredAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceFactRecordedInAuditLedger = defineLink({
  apiName: "complianceFactRecordedInAuditLedger",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceComplianceFact",
      displayName: "sourceComplianceFact",
      pluralDisplayName: "sourceComplianceFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Individually verify a compliance fact and record the verification timestamp and confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factStatement: reqStr(),
    verificationMethod: reqStr(),
    verificationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Register a new self-regulatory rule in the MPOA catalog with effective date and category.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable audit trail entry recording a state change or verification event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryTimestamp: reqTs(),
    actionType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMunicipalityReference = defineCreateObjectAction({
  objectType: objMunicipalityRecord,
  apiName: "update-municipality-reference",
  displayName: "Update Municipality Reference",
  description: "Update municipality-level reference data including population estimates and status flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    municipalityName: reqStr(),
    iso3166Subdivision: reqStr(),
    populationEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshCountryRecord = defineCreateObjectAction({
  objectType: objCountryRecord,
  apiName: "refresh-country-record",
  displayName: "Refresh Country Record",
  description: "Refresh ISO 3166 country reference data for Malaysia alignment with MPOA scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    countryName: reqStr(),
    iso3166Alpha3: reqStr(),
    iso3166Alpha2: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
