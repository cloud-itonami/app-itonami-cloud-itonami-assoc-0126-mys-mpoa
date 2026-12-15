import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MpoaAssociation } from './MpoaAssociation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CountryRecord {
  export type PropertyKeys =
    | 'countryName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'iso3166Alpha2'
    | 'iso3166Alpha3'
    | 'iso3166Numeric'
    | 'isPalmOilProducer'
    | 'regionName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registeredAssociation: $SingleLinkAccessor<MpoaAssociation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CountryName'
     */
    readonly countryName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Alpha2'
     */
    readonly iso3166Alpha2: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Alpha3'
     */
    readonly iso3166Alpha3: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Numeric'
     */
    readonly iso3166Numeric: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPalmOilProducer'
     */
    readonly isPalmOilProducer: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionName'
     */
    readonly regionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CountryRecord, CountryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CountryRecord.Props = keyof CountryRecord.Props,
  > = $Osdk.Instance<CountryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CountryRecord.Props = keyof CountryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CountryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CountryRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CountryRecord.ObjectSet;
    props: CountryRecord.Props;
    linksType: CountryRecord.Links;
    strictProps: CountryRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CountryRecord';
    description: 'Country-level ISO 3166 reference data for Malaysia aligned with MPOA scope.';
    displayName: 'Country Reference';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      registeredAssociation: $ObjectMetadata.Link<MpoaAssociation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CountryName'
       */
      countryName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Alpha2'
       */
      iso3166Alpha2: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Alpha3'
       */
      iso3166Alpha3: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Numeric'
       */
      iso3166Numeric: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPalmOilProducer'
       */
      isPalmOilProducer: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionName'
       */
      regionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CountryRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CountryRecord = {
  type: 'object',
  apiName: 'CountryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CountryRecord',
  },
} satisfies CountryRecord & { internalDoNotUseMetadata: { rid: string } } as CountryRecord;
