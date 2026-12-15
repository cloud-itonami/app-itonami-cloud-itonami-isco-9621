import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9621 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDeliveryRoute = defineObject({
  apiName: "DeliveryRoute",
  displayName: "Delivery Route",
  pluralDisplayName: "Delivery Routes",
  description: "A scheduled route for a messenger, package-deliverer, or luggage-porter crew to follow.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    originLocation: str(),
    destinationLocation: str(),
    estimatedDurationMinutes: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    crewId: str(),
    packageId: str(),
    advisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual messenger, package-deliverer, or luggage-porter assigned to delivery operations.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    iscoOccupationCode: str(),
    certificationLevel: int(),
    isAvailable: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryPackage = defineObject({
  apiName: "DeliveryPackage",
  displayName: "Delivery Package",
  pluralDisplayName: "Delivery Packages",
  description: "A package or luggage item tracked through the delivery pipeline.",
  primaryKeyPropertyApiName: "packageId",
  titlePropertyApiName: "packageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    packageId: str(),
    packageWeightKg: dbl(),
    deliveryPriority: str(),
    isPerishable: bool(),
    dispatchedAt: ts(),
    currentStatus: str(),
    measurementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An immutable audit entry produced by the CourierRouteGovernor for each governed decision.",
  primaryKeyPropertyApiName: "governanceId",
  titlePropertyApiName: "governanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governanceId: str(),
    decisionOutcome: str(),
    governorNodeId: str(),
    policyVersion: str(),
    isEscalated: bool(),
    decidedAt: ts(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsAdvisor = defineObject({
  apiName: "LogisticsAdvisor",
  displayName: "Logistics Advisor",
  pluralDisplayName: "Logistics Advisors",
  description: "An advisory record produced by the CourierRouteAdvisor for route and crew optimization suggestions.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    recommendationType: str(),
    confidenceScore: dbl(),
    suggestedRouteId: str(),
    isAdopted: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalMeasurement = defineObject({
  apiName: "PhysicalMeasurement",
  displayName: "Physical Measurement",
  pluralDisplayName: "Physical Measurements",
  description: "A measurement record from the physical-AI bot (physai) used for route feasibility and load validation.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    sensorType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    isWithinThreshold: bool(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToRoute = defineLink({
  apiName: "assignedToRoute",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkCarriedOnRoute = defineLink({
  apiName: "carriedOnRoute",
  one: {
    object: objDeliveryPackage,
    metadata: {
      apiName: "carriedPackages",
      displayName: "carriedPackages",
      pluralDisplayName: "carriedPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "carryingRoute",
      displayName: "carryingRoute",
      pluralDisplayName: "carryingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "packageId",
});

export const linkGovernedByRecord = defineLink({
  apiName: "governedByRecord",
  one: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governedRoute",
      displayName: "governedRoute",
      pluralDisplayName: "governedRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkAdvisedForRoute = defineLink({
  apiName: "advisedForRoute",
  one: {
    object: objLogisticsAdvisor,
    metadata: {
      apiName: "advisedRoutes",
      displayName: "advisedRoutes",
      pluralDisplayName: "advisedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "advisingRecord",
      displayName: "advisingRecord",
      pluralDisplayName: "advisingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkMeasuredForPackage = defineLink({
  apiName: "measuredForPackage",
  one: {
    object: objPhysicalMeasurement,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryPackage,
    metadata: {
      apiName: "measuredPackage",
      displayName: "measuredPackage",
      pluralDisplayName: "measuredPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "measurementId",
});

export const actionAssignCrewToRoute = defineCreateObjectAction({
  objectType: objDeliveryRoute,
  apiName: "assign-crew-to-route",
  displayName: "Assign Crew to Route",
  description: "Assigns a crew member to a delivery route and updates availability status.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeName: reqStr(),
    originLocation: reqStr(),
    destinationLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchPackage = defineCreateObjectAction({
  objectType: objDeliveryPackage,
  apiName: "dispatch-package",
  displayName: "Dispatch Package",
  description: "Marks a package as dispatched and records the dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    packageId: reqStr(),
    packageWeightKg: reqDbl(),
    deliveryPriority: reqStr(),
    isPerishable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Approves an escalated governance decision requiring human review.",
  status: "active",
  parameterConfiguration: {
    governanceId: reqStr(),
    decisionOutcome: reqStr(),
    governorNodeId: reqStr(),
    policyVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdoptAdvisorRecommendation = defineCreateObjectAction({
  objectType: objLogisticsAdvisor,
  apiName: "adopt-advisor-recommendation",
  displayName: "Adopt Advisor Recommendation",
  description: "Marks an advisor recommendation as adopted by the governor for execution.",
  status: "active",
  parameterConfiguration: {
    advisorId: reqStr(),
    recommendationType: reqStr(),
    confidenceScore: reqDbl(),
    suggestedRouteId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidatePhysicalMeasurement = defineCreateObjectAction({
  objectType: objPhysicalMeasurement,
  apiName: "validate-physical-measurement",
  displayName: "Validate Physical Measurement",
  description: "Validates a physical measurement against route feasibility thresholds.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    sensorType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
