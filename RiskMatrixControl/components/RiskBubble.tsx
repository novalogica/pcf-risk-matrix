import * as React from "react";
import { memo, useContext } from "react";
import { PCFContext } from "../context/pcf-context";
import { isValidCssColor } from "./RiskMatrixComponent";
import { Tooltip } from "@fluentui/react-components";
import { Stack, Text } from "@fluentui/react";

interface IBubbleProps {
  id: string;
  severity: number;
  probability: number;
  description: string;
  noCaptionIndividual: boolean;
  colorParam?: string;
}

const randomColor = (): string => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;

};

const colorMap = new Map<string, string>();

export const resolveRiskColor = (id: string, colorParam?: string): string => {
  if (colorParam && isValidCssColor(colorParam)) {
    colorMap.set(id, colorParam);
    return colorParam;
  }
  const colorMapped = colorMap.get(id);
  if (colorMapped) return colorMapped;

  const color = randomColor();
  colorMap.set(id, color);
  return color;
};

const RiskBubble = memo(
  ({
    id,
    severity,
    probability,
    description,
    noCaptionIndividual,
    colorParam,
  }: IBubbleProps) => {
    const { context } = useContext(PCFContext);
    const size = 16;
    const rawGridSize = context.parameters.gridSize.raw
      ? parseInt(context.parameters.gridSize.raw.toString())
      : 4;
    const gridSize = Math.max(1, Math.min(rawGridSize, 15));
    const cellSize = context.parameters.cellSize.raw
      ? parseInt(context.parameters.cellSize.raw.toString())
      : 100;
    const startIndex = Number(context.parameters.axisStartIndex?.raw) === 0 ? 0 : 1;

    const getPosition = (gravidade: number, probabilidade: number) => ({
      left: (probabilidade - startIndex) * cellSize - size / 2 + 1.5,
      top: (gridSize - (gravidade - startIndex)) * cellSize - size / 2 + 1.5,
    });

    const color = resolveRiskColor(id, colorParam);
    const { left, top } = getPosition(severity, probability);

    const bubble = (
      <div
        className="riskBuble"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          boxShadow: "0 0 8px rgba(0,0,0,0.25)",
          backgroundColor: color,
          alignItems: "center",
          fontWeight: 500,
          justifyContent: "center",
          left,
          top,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1.25)";
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 0 12px rgba(0,0,0,0.4)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLElement).style.boxShadow =
            "0 0 8px rgba(0,0,0,0.25)";
        }}
      ></div>
    );

    if (noCaptionIndividual) return bubble;

    return (
      <Tooltip
        content={
          <Stack tokens={{ childrenGap: "4px" }}>
            <Stack
              key={id}
              horizontal
              verticalAlign="center"
              tokens={{ childrenGap: "6px" }}
            >
              <div
                style={{
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  boxShadow: "0 0 4px rgba(0, 0, 0, 0.4)",
                  backgroundColor: color,
                  border: "1px solid rgba(0,0,0,0.2)",
                }}
              />
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: 180,
                }}
              >
                {description && description.trim().length > 0
                  ? `${id} - ${description}`
                  : id}
              </Text>
            </Stack>
          </Stack>
        }
        relationship="label"
        withArrow
      >
        {bubble}
      </Tooltip>
    );
  }
);

RiskBubble.displayName = "RiskBubble";
export default RiskBubble;
