import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryVerification } from './RegulatoryVerification.js';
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

export namespace TradingGovernorPolicy {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveFrom'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'maxExposurePerCounterparty'
    | 'minCreditScore'
    | 'policyName'
    | 'requiresExciseVerification'
    | 'requiresSanctionsScreening'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly verification: RegulatoryVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFrom'
     */
    readonly effectiveFrom: $PropType['timestamp'] | undefined;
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
     *   display name: 'MaxExposurePerCounterparty'
     */
    readonly maxExposurePerCounterparty: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinCreditScore'
     */
    readonly minCreditScore: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyName'
     */
    readonly policyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresExciseVerification'
     */
    readonly requiresExciseVerification: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresSanctionsScreening'
     */
    readonly requiresSanctionsScreening: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TradingGovernorPolicy, TradingGovernorPolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradingGovernorPolicy.Props = keyof TradingGovernorPolicy.Props,
  > = $Osdk.Instance<TradingGovernorPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradingGovernorPolicy.Props = keyof TradingGovernorPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TradingGovernorPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TradingGovernorPolicy';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TradingGovernorPolicy.ObjectSet;
    props: TradingGovernorPolicy.Props;
    linksType: TradingGovernorPolicy.Links;
    strictProps: TradingGovernorPolicy.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TradingGovernorPolicy';
    description: 'A governance policy record defining the rules and thresholds enforced by the Fuel Trading Governor for counterparty and trade approval.';
    displayName: 'Trading Governor Policy';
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
      verification: $ObjectMetadata.Link<RegulatoryVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFrom'
       */
      effectiveFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'MaxExposurePerCounterparty'
       */
      maxExposurePerCounterparty: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinCreditScore'
       */
      minCreditScore: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyName'
       */
      policyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresExciseVerification'
       */
      requiresExciseVerification: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresSanctionsScreening'
       */
      requiresSanctionsScreening: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.TradingGovernorPolicy';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TradingGovernorPolicy = {
  type: 'object',
  apiName: 'TradingGovernorPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TradingGovernorPolicy',
  },
} satisfies TradingGovernorPolicy & { internalDoNotUseMetadata: { rid: string } } as TradingGovernorPolicy;
