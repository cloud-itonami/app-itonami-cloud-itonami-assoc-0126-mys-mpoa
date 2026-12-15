import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshCountryRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryName: {
      displayName: 'CountryName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Alpha2: {
      displayName: 'Iso3166Alpha2';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Alpha3: {
      displayName: 'Iso3166Alpha3';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Numeric: {
      displayName: 'Iso3166Numeric';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isPalmOilProducer: {
      displayName: 'IsPalmOilProducer';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    regionName: {
      displayName: 'RegionName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Refresh ISO 3166 country reference data for Malaysia alignment with MPOA scope.
   */
  export interface Params {
    readonly countryName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Alpha2: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Alpha3: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Numeric?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isPalmOilProducer?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly regionName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refresh ISO 3166 country reference data for Malaysia alignment with MPOA scope.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshCountryRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshCountryRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Refresh ISO 3166 country reference data for Malaysia alignment with MPOA scope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} countryName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Alpha2
 * @param {ActionParam.PrimitiveType<"string">} iso3166Alpha3
 * @param {ActionParam.PrimitiveType<"integer">} [iso3166Numeric]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPalmOilProducer]
 * @param {ActionParam.PrimitiveType<"string">} [regionName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshCountryRecord extends ActionDefinition<refreshCountryRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshCountryRecord';
    description: 'Refresh ISO 3166 country reference data for Malaysia alignment with MPOA scope.';
    displayName: 'Refresh Country Record';
    modifiedEntities: {
      CountryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshCountryRecord.ParamsDefinition;
    rid: 'ri.action.refresh-country-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-country-record';

    signatures: refreshCountryRecord.Signatures;
  };
  apiName: 'refreshCountryRecord';
  type: 'action';
  unsanitizedApiName: 'refresh-country-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshCountryRecord: refreshCountryRecord = {
  apiName: 'refreshCountryRecord',
  type: 'action',
  unsanitizedApiName: 'refresh-country-record',
  osdkMetadata: $osdkMetadata,
};
