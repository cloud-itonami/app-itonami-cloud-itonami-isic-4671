import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveFuelOrder {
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
    fuelType: {
      displayName: 'FuelType';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderReference: {
      displayName: 'OrderReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedDeliveryDate: {
      displayName: 'RequestedDeliveryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    unitPricePerLitre: {
      displayName: 'UnitPricePerLitre';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    volumeLitres: {
      displayName: 'VolumeLitres';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Approves a fuel order after the trading governor validates counterparty credit, sanctions screening, and excise compliance against active governance policies.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderReference: ActionParam.PrimitiveType<'string'>;

    readonly requestedDeliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly unitPricePerLitre?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volumeLitres: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a fuel order after the trading governor validates counterparty credit, sanctions screening, and excise compliance against active governance policies.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveFuelOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveFuelOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a fuel order after the trading governor validates counterparty credit, sanctions screening, and excise compliance against active governance policies.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fuelType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} orderReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedDeliveryDate]
 * @param {ActionParam.PrimitiveType<"double">} [unitPricePerLitre]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} volumeLitres
 */
export interface approveFuelOrder extends ActionDefinition<approveFuelOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFuelOrder';
    description: 'Approves a fuel order after the trading governor validates counterparty credit, sanctions screening, and excise compliance against active governance policies.';
    displayName: 'Approve Fuel Order';
    modifiedEntities: {
      FuelOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: approveFuelOrder.ParamsDefinition;
    rid: 'ri.action.approve-fuel-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-fuel-order';

    signatures: approveFuelOrder.Signatures;
  };
  apiName: 'approveFuelOrder';
  type: 'action';
  unsanitizedApiName: 'approve-fuel-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveFuelOrder: approveFuelOrder = {
  apiName: 'approveFuelOrder',
  type: 'action',
  unsanitizedApiName: 'approve-fuel-order',
  osdkMetadata: $osdkMetadata,
};
