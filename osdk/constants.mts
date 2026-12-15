export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9621" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-962-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.courierroutescheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9621" as const;
export const ONTOLOGY_DISPLAY_NAME = "Messenger & Package Delivery Route Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 9621 delivery-route scheduling, crew coordination, and logistics governance across messenger, package-deliverer, and luggage-porter operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/courier-route-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeliveryRoute": "routeId",
  "CrewMember": "crewId",
  "DeliveryPackage": "packageId",
  "GovernanceRecord": "governanceId",
  "LogisticsAdvisor": "advisorId",
  "PhysicalMeasurement": "measurementId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-route": {
    "objectType": "DeliveryRoute",
    "primaryKey": "routeId"
  },
  "dispatch-package": {
    "objectType": "DeliveryPackage",
    "primaryKey": "packageId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceRecord",
    "primaryKey": "governanceId"
  },
  "adopt-advisor-recommendation": {
    "objectType": "LogisticsAdvisor",
    "primaryKey": "advisorId"
  },
  "validate-physical-measurement": {
    "objectType": "PhysicalMeasurement",
    "primaryKey": "measurementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
