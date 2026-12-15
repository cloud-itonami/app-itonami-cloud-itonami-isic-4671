import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    maxExposurePerCounterparty: {
      displayName: 'MaxExposurePerCounterparty';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    minCreditScore: {
      displayName: 'MinCreditScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresExciseVerification: {
      displayName: 'RequiresExciseVerification';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiresSanctionsScreening: {
      displayName: 'RequiresSanctionsScreening';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Updates trading governor policy thresholds including minimum credit score, maximum exposure, and mandatory verification requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxExposurePerCounterparty: ActionParam.PrimitiveType<'double'>;

    readonly minCreditScore: ActionParam.PrimitiveType<'integer'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly requiresExciseVerification?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiresSanctionsScreening?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates trading governor policy thresholds including minimum credit score, maximum exposure, and mandatory verification requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates trading governor policy thresholds including minimum credit score, maximum exposure, and mandatory verification requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} maxExposurePerCounterparty
 * @param {ActionParam.PrimitiveType<"integer">} minCreditScore
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresExciseVerification]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresSanctionsScreening]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGovernorPolicy extends ActionDefinition<updateGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGovernorPolicy';
    description: 'Updates trading governor policy thresholds including minimum credit score, maximum exposure, and mandatory verification requirements.';
    displayName: 'Update Governor Policy';
    modifiedEntities: {
      TradingGovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.update-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-governor-policy';

    signatures: updateGovernorPolicy.Signatures;
  };
  apiName: 'updateGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'update-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGovernorPolicy: updateGovernorPolicy = {
  apiName: 'updateGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'update-governor-policy',
  osdkMetadata: $osdkMetadata,
};
