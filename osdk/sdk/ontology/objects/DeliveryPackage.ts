import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DeliveryRoute } from './DeliveryRoute.js';
import type { PhysicalMeasurement } from './PhysicalMeasurement.js';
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

export namespace DeliveryPackage {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentStatus'
    | 'deliveryPriority'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPerishable'
    | 'measurementId'
    | 'packageId'
    | 'packageWeightKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly carriedPackages: DeliveryRoute.ObjectSet;
    readonly measuredPackage: $SingleLinkAccessor<PhysicalMeasurement>;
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
     *   display name: 'CurrentStatus'
     */
    readonly currentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryPriority'
     */
    readonly deliveryPriority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsPerishable'
     */
    readonly isPerishable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementId'
     */
    readonly measurementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackageId'
     */
    readonly packageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PackageWeightKg'
     */
    readonly packageWeightKg: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeliveryPackage, DeliveryPackage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryPackage.Props = keyof DeliveryPackage.Props,
  > = $Osdk.Instance<DeliveryPackage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryPackage.Props = keyof DeliveryPackage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeliveryPackage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeliveryPackage';
  primaryKeyApiName: 'packageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeliveryPackage.ObjectSet;
    props: DeliveryPackage.Props;
    linksType: DeliveryPackage.Links;
    strictProps: DeliveryPackage.StrictProps;
    requiredProps: 'packageId';
    apiName: 'DeliveryPackage';
    description: 'A package or luggage item tracked through the delivery pipeline.';
    displayName: 'Delivery Package';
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
      carriedPackages: $ObjectMetadata.Link<DeliveryRoute, true>;
      measuredPackage: $ObjectMetadata.Link<PhysicalMeasurement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'packageId';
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
       *   display name: 'CurrentStatus'
       */
      currentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryPriority'
       */
      deliveryPriority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsPerishable'
       */
      isPerishable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementId'
       */
      measurementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageId'
       */
      packageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageWeightKg'
       */
      packageWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.DeliveryPackage';
    status: 'ACTIVE';
    titleProperty: 'packageId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeliveryPackage = {
  type: 'object',
  apiName: 'DeliveryPackage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'packageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeliveryPackage',
  },
} satisfies DeliveryPackage & { internalDoNotUseMetadata: { rid: string } } as DeliveryPackage;
