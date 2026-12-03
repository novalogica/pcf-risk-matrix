import * as React from "react";
import { DPIARisk } from "../interfaces/DPIARisk";
import RiskBubble, { resolveRiskColor } from "./RiskBubble";
import { Stack, Text } from "@fluentui/react";
import { Tooltip } from "@fluentui/react-components";

interface IProps {
  group: DPIARisk[];
  gridSize: number;
  cellSize: number;
  startIndex: number;
}

const RiskBubbleGroup: React.FC<IProps> = ({ group, gridSize, cellSize, startIndex }) => {
  const { Severity, Probability } = group[0];
  const multiple = group.length > 1;
  const size = 16;
  const overlapOffset = 7;

  const left = size / 2 + (Probability - startIndex) * cellSize - size / 2 + 1.5;
  const top = (gridSize - (Severity - startIndex)) * cellSize - size / 2;

  if (!multiple) {
    const r = group[0];
    return (
      <RiskBubble
        id={r.id}
        severity={r.Severity}
        probability={r.Probability}
        noCaptionIndividual={false}
        description={r.Description}
        colorParam={r.Color}
      />
    );
  }

  const tooltipContent = (
    <Stack tokens={{ childrenGap: "4px" }}>
      {group.map((r) => {
        const color = resolveRiskColor(r.id, r.Color);
        return (
          <Stack
            key={r.id}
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
              {r.Description && r.Description.trim().length > 0
                ? `${r.id} - ${r.Description}`
                : r.id}
            </Text>
          </Stack>
        );
      })}
    </Stack>
  );

  return (
    <Tooltip content={tooltipContent} withArrow relationship="label">
      <div
        style={{
          position: "absolute",
          left: left,
          top: top,
        }}
      >
        <div
          style={{
            position: "absolute",
            display: "flex",
            left: -left - ((group.length - 1) * overlapOffset) / 2,
            top: -top,
          }}
        >
          {group.map((r, i) => (
            <div
              key={r.id}
              style={{
                position: "absolute",
                left: i * overlapOffset,
              }}
            >
              <RiskBubble
                id={r.id}
                severity={r.Severity}
                probability={r.Probability}
                noCaptionIndividual={true}
                description={r.Description}
              />
            </div>
          ))}
        </div>
      </div>
    </Tooltip>
  );
};

RiskBubbleGroup.displayName = "RiskBubbleGroup";
export default RiskBubbleGroup;
 