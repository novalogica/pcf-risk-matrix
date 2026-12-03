import * as React from "react";
import { Tooltip, Text } from "@fluentui/react-components";
import { DPIARisk } from "../interfaces/DPIARisk";
import { Stack } from "@fluentui/react";
import { resolveRiskColor } from "./RiskBubble";

interface RiskCaptionProps {
    risks: DPIARisk[];
    gridSize: number;
    cellSize: number;
}

const RiskCaption: React.FC<RiskCaptionProps> = ({ risks, gridSize, cellSize }) => {
    return (
        <Stack
            horizontal
            wrap
            tokens={{ childrenGap: "20px" }}
            horizontalAlign="center"
            style={{
                position: "absolute",
                top: gridSize * cellSize + 100,
                left: "48%",
                transform: "translateX(-50%)",
                padding: "8px 16px",
                width: gridSize * cellSize + 180,
            }}
        >
            {risks.map((risk) => {
                const color = resolveRiskColor(risk.id, risk.Color); 
                return (
                    <Stack
                        key={risk.id}
                        horizontal
                        verticalAlign="center"
                        tokens={{ childrenGap: "6px" }}
                    >
                        <div
                            style={{
                                width: 16,
                                height: 16,
                                borderRadius: "50%",
                                boxShadow: "0 0 4px rgba(0, 0, 0, 0.4)",
                                backgroundColor: color,
                                border: "1px solid rgba(0,0,0,0.2)",
                            }}
                        />
                        <Text
                            style={{ fontSize: 14, fontWeight: 600, whiteSpace: "nowrap" }}
                        >
                            {risk.id}
                        </Text>
                    </Stack>
                );
            })}
        </Stack>
    );
};

RiskCaption.displayName = "RiskCaption";
export default RiskCaption;