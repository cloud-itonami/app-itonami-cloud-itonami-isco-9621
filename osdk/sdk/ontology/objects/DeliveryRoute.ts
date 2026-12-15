import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewMember } from './CrewMember.js';
import type { DeliveryPackage } from './DeliveryPackage.js';
import type { GovernanceRecord } from './GovernanceRecord.js';
import type { LogisticsAdvisor } from './LogisticsAdvisor.js';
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

export namespace DeliveryRoute {
  export type PropertyKeys =
    | 'advisorId'
    | 'createdAt'
    | 'crewId'
    | 'destinationLocation'
    | 'egressPermitted'
    | 'estimatedDurationMinutes'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastModifiedAt'
    | 'originLocation'
    | 'packageId'
    | 'routeId'
    | 'routeName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advisingRecord: $SingleLinkAccessor<LogisticsAdvisor>;
    readonly assignedCrewMembers: $SingleLinkAccessor<CrewMember>;
    readonly carryingRoute: $SingleLinkAccessor<DeliveryPackage>;
    readonly governanceRecords: GovernanceRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrewId'
     */
    readonly crewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationLocation'
     */
    readonly destinationLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationMinutes'
     */
    readonly estimatedDurationMinutes: $PropType['integer'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginLocation'
     */
    readonly originLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PackageId'
     */
    readonly packageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RouteName'
     */
    readonly routeName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeliveryRoute, DeliveryRoute.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryRoute.Props = keyof DeliveryRoute.Props,
  > = $Osdk.Instance<DeliveryRoute, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryRoute.Props = keyof DeliveryRoute.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeliveryRoute extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeliveryRoute';
  primaryKeyApiName: 'routeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeliveryRoute.ObjectSet;
    props: DeliveryRoute.Props;
    linksType: DeliveryRoute.Links;
    strictProps: DeliveryRoute.StrictProps;
    requiredProps: 'routeId';
    apiName: 'DeliveryRoute';
    description: 'A scheduled route for a messenger, package-deliverer, or luggage-porter crew to follow.';
    displayName: 'Delivery Route';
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
      advisingRecord: $ObjectMetadata.Link<LogisticsAdvisor, false>;
      assignedCrewMembers: $ObjectMetadata.Link<CrewMember, false>;
      carryingRoute: $ObjectMetadata.Link<DeliveryPackage, false>;
      governanceRecords: $ObjectMetadata.Link<GovernanceRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'routeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewId'
       */
      crewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationLocation'
       */
      destinationLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationMinutes'
       */
      estimatedDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginLocation'
       */
      originLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PackageId'
       */
      packageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteName'
       */
      routeName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DeliveryRoute';
    status: 'ACTIVE';
    titleProperty: 'routeId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeliveryRoute = {
  type: 'object',
  apiName: 'DeliveryRoute',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'routeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeliveryRoute',
  },
} satisfies DeliveryRoute & { internalDoNotUseMetadata: { rid: string } } as DeliveryRoute;
