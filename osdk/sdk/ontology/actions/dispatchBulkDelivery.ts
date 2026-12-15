import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchBulkDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualArrival: {
      displayName: 'ActualArrival';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationFacility: {
      displayName: 'DestinationFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchReference: {
      displayName: 'DispatchReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    originFacility: {
      displayName: 'OriginFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDeparture: {
      displayName: 'ScheduledDeparture';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transportMode: {
      displayName: 'TransportMode';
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
   * Creates and schedules a bulk fuel delivery dispatch from an approved order, assigning origin and destination facilities and transport mode.
   */
  export interface Params {
    readonly actualArrival?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly dispatchReference: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originFacility: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDeparture?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transportMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and schedules a bulk fuel delivery dispatch from an approved order, assigning origin and destination facilities and transport mode.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchBulkDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchBulkDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and schedules a bulk fuel delivery dispatch from an approved order, assigning origin and destination facilities and transport mode.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualArrival]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"string">} dispatchReference
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originFacility
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledDeparture]
 * @param {ActionParam.PrimitiveType<"string">} [transportMode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchBulkDelivery extends ActionDefinition<dispatchBulkDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchBulkDelivery';
    description: 'Creates and schedules a bulk fuel delivery dispatch from an approved order, assigning origin and destination facilities and transport mode.';
    displayName: 'Dispatch Bulk Delivery';
    modifiedEntities: {
      DeliveryDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchBulkDelivery.ParamsDefinition;
    rid: 'ri.action.dispatch-bulk-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-bulk-delivery';

    signatures: dispatchBulkDelivery.Signatures;
  };
  apiName: 'dispatchBulkDelivery';
  type: 'action';
  unsanitizedApiName: 'dispatch-bulk-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchBulkDelivery: dispatchBulkDelivery = {
  apiName: 'dispatchBulkDelivery',
  type: 'action',
  unsanitizedApiName: 'dispatch-bulk-delivery',
  osdkMetadata: $osdkMetadata,
};
