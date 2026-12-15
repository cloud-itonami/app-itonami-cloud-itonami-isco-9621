import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adoptAdvisorRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAdopted: {
      displayName: 'IsAdopted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recommendationType: {
      displayName: 'RecommendationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suggestedRouteId: {
      displayName: 'SuggestedRouteId';
      multiplicity: false;
      nullable: false;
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
   * Marks an advisor recommendation as adopted by the governor for execution.
   */
  export interface Params {
    readonly advisorId: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAdopted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recommendationType: ActionParam.PrimitiveType<'string'>;

    readonly suggestedRouteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an advisor recommendation as adopted by the governor for execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adoptAdvisorRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adoptAdvisorRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an advisor recommendation as adopted by the governor for execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisorId
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdopted]
 * @param {ActionParam.PrimitiveType<"string">} recommendationType
 * @param {ActionParam.PrimitiveType<"string">} suggestedRouteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adoptAdvisorRecommendation extends ActionDefinition<adoptAdvisorRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adoptAdvisorRecommendation';
    description: 'Marks an advisor recommendation as adopted by the governor for execution.';
    displayName: 'Adopt Advisor Recommendation';
    modifiedEntities: {
      LogisticsAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: adoptAdvisorRecommendation.ParamsDefinition;
    rid: 'ri.action.adopt-advisor-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adopt-advisor-recommendation';

    signatures: adoptAdvisorRecommendation.Signatures;
  };
  apiName: 'adoptAdvisorRecommendation';
  type: 'action';
  unsanitizedApiName: 'adopt-advisor-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const adoptAdvisorRecommendation: adoptAdvisorRecommendation = {
  apiName: 'adoptAdvisorRecommendation',
  type: 'action',
  unsanitizedApiName: 'adopt-advisor-recommendation',
  osdkMetadata: $osdkMetadata,
};
