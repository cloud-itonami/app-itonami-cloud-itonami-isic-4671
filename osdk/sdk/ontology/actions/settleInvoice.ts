import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleInvoice {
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
    exciseDutyAmount: {
      displayName: 'ExciseDutyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    grossAmount: {
      displayName: 'GrossAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPaid: {
      displayName: 'IsPaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    netAmount: {
      displayName: 'NetAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    paymentDueDate: {
      displayName: 'PaymentDueDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Issues and settles an invoice for a completed delivery, calculating excise duties and net amounts per jurisdiction.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exciseDutyAmount: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossAmount: ActionParam.PrimitiveType<'double'>;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly isPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly netAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly paymentDueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues and settles an invoice for a completed delivery, calculating excise duties and net amounts per jurisdiction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleInvoice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleInvoice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues and settles an invoice for a completed delivery, calculating excise duties and net amounts per jurisdiction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} exciseDutyAmount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossAmount
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaid]
 * @param {ActionParam.PrimitiveType<"double">} [netAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [paymentDueDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleInvoice extends ActionDefinition<settleInvoice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleInvoice';
    description: 'Issues and settles an invoice for a completed delivery, calculating excise duties and net amounts per jurisdiction.';
    displayName: 'Settle Invoice';
    modifiedEntities: {
      InvoiceSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleInvoice.ParamsDefinition;
    rid: 'ri.action.settle-invoice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-invoice';

    signatures: settleInvoice.Signatures;
  };
  apiName: 'settleInvoice';
  type: 'action';
  unsanitizedApiName: 'settle-invoice';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleInvoice: settleInvoice = {
  apiName: 'settleInvoice',
  type: 'action',
  unsanitizedApiName: 'settle-invoice',
  osdkMetadata: $osdkMetadata,
};
