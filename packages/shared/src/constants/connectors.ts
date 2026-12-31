export const CONNECTORS = {
  J1772: { label: "Type 1 (J1772)", current: "AC" },
  TYPE2: { label: "Type 2 (Mennekes)", current: "AC" },
  GBT_AC: { label: "GB/T AC", current: "AC" },
  CCS1: { label: "CCS1", current: "DC" },
  CCS2: { label: "CCS2", current: "DC" },
  CHADEMO: { label: "CHAdeMO", current: "DC" },
  GBT_DC: { label: "GB/T DC", current: "DC" },
  TESLA: { label: "Tesla", current: "DC" },
} as const;

export type ConnectorType = keyof typeof CONNECTORS;

export const CONNECTOR_TYPES = Object.keys(CONNECTORS) as [ConnectorType, ...ConnectorType[]];