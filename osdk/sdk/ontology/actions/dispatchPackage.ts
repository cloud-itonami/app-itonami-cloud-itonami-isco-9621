import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchPackage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStatus: {
      displayName: 'CurrentStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    deliveryPriority: {
      displayName: 'DeliveryPriority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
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
    isPerishable: {
      displayName: 'IsPerishable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    packageId: {
      displayName: 'PackageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    packageWeightKg: {
      displayName: 'PackageWeightKg';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks a package as dispatched and records the dispatch timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly deliveryPriority: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPerishable: ActionParam.PrimitiveType<'boolean'>;

    readonly measurementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly packageId: ActionParam.PrimitiveType<'string'>;

    readonly packageWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a package as dispatched and records the dispatch timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchPackage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchPackage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a package as dispatched and records the dispatch timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentStatus]
 * @param {ActionParam.PrimitiveType<"string">} deliveryPriority
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPerishable
 * @param {ActionParam.PrimitiveType<"string">} [measurementId]
 * @param {ActionParam.PrimitiveType<"string">} packageId
 * @param {ActionParam.PrimitiveType<"double">} packageWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchPackage extends ActionDefinition<dispatchPackage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchPackage';
    description: 'Marks a package as dispatched and records the dispatch timestamp.';
    displayName: 'Dispatch Package';
    modifiedEntities: {
      DeliveryPackage: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchPackage.ParamsDefinition;
    rid: 'ri.action.dispatch-package';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-package';

    signatures: dispatchPackage.Signatures;
  };
  apiName: 'dispatchPackage';
  type: 'action';
  unsanitizedApiName: 'dispatch-package';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchPackage: dispatchPackage = {
  apiName: 'dispatchPackage',
  type: 'action',
  unsanitizedApiName: 'dispatch-package',
  osdkMetadata: $osdkMetadata,
};
