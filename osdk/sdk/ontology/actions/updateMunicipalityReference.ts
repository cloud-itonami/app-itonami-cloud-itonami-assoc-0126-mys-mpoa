import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMunicipalityReference {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCapitalCity: {
      displayName: 'IsCapitalCity';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Subdivision: {
      displayName: 'Iso3166Subdivision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    municipalityName: {
      displayName: 'MunicipalityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    populationEstimate: {
      displayName: 'PopulationEstimate';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Update municipality-level reference data including population estimates and status flags.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCapitalCity?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Subdivision: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly municipalityName: ActionParam.PrimitiveType<'string'>;

    readonly populationEstimate: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update municipality-level reference data including population estimates and status flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMunicipalityReference.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMunicipalityReference.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update municipality-level reference data including population estimates and status flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCapitalCity]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Subdivision
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} municipalityName
 * @param {ActionParam.PrimitiveType<"integer">} populationEstimate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMunicipalityReference extends ActionDefinition<updateMunicipalityReference.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMunicipalityReference';
    description: 'Update municipality-level reference data including population estimates and status flags.';
    displayName: 'Update Municipality Reference';
    modifiedEntities: {
      MunicipalityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMunicipalityReference.ParamsDefinition;
    rid: 'ri.action.update-municipality-reference';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-municipality-reference';

    signatures: updateMunicipalityReference.Signatures;
  };
  apiName: 'updateMunicipalityReference';
  type: 'action';
  unsanitizedApiName: 'update-municipality-reference';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMunicipalityReference: updateMunicipalityReference = {
  apiName: 'updateMunicipalityReference',
  type: 'action',
  unsanitizedApiName: 'update-municipality-reference',
  osdkMetadata: $osdkMetadata,
};
