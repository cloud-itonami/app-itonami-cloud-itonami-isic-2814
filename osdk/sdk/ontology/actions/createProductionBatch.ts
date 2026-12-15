import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createProductionBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchTimestamp: {
      displayName: 'BatchTimestamp';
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
    defectRate: {
      displayName: 'DefectRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    dimensionalTolerance: {
      displayName: 'DimensionalTolerance';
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
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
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
   * Initiate a new production batch for bearings, gears, or driving elements with product type, tolerance, quantity, and defect-rate parameters.
   */
  export interface Params {
    readonly batchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly dimensionalTolerance: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new production batch for bearings, gears, or driving elements with product type, tolerance, quantity, and defect-rate parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createProductionBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createProductionBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new production batch for bearings, gears, or driving elements with product type, tolerance, quantity, and defect-rate parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [batchTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [defectRate]
 * @param {ActionParam.PrimitiveType<"string">} dimensionalTolerance
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createProductionBatch extends ActionDefinition<createProductionBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createProductionBatch';
    description: 'Initiate a new production batch for bearings, gears, or driving elements with product type, tolerance, quantity, and defect-rate parameters.';
    displayName: 'Create Production Batch';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: createProductionBatch.ParamsDefinition;
    rid: 'ri.action.create-production-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-production-batch';

    signatures: createProductionBatch.Signatures;
  };
  apiName: 'createProductionBatch';
  type: 'action';
  unsanitizedApiName: 'create-production-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const createProductionBatch: createProductionBatch = {
  apiName: 'createProductionBatch',
  type: 'action',
  unsanitizedApiName: 'create-production-batch',
  osdkMetadata: $osdkMetadata,
};
