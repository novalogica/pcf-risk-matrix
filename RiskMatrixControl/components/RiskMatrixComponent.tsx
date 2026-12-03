import * as React from "react";
import { memo, useContext } from "react";
import { Stack, Text, Tooltip } from "@fluentui/react";
import { PCFContext } from "../context/pcf-context";
import RiskBubble, { } from "./RiskBubble";
import { DPIARisk } from "../interfaces/DPIARisk";
import RiskCaption from "./RiskCaption";
import RiskBubbleGroup from "./RiskBubbleGroup";
import RiskMatrixGrid from "./RiskMatrixGrid";
import { ColorConfig } from "../interfaces/ColorConfig";

interface IProps {
    risks: DPIARisk[];
    colorConfig?: ColorConfig | null;
}

export const isValidCssColor = (configColor: string): boolean => {
        if (!configColor) return false;
        const cssColor = new Option().style;
        cssColor.color = configColor;
        return cssColor.color !== "";
    };

const RiskMatrixComponent = memo(({ risks, colorConfig }: IProps) => {
    const { context } = useContext(PCFContext);
    const rawGridSize = context.parameters.gridSize.raw ? parseInt(context.parameters.gridSize.raw.toString()) : 4;
    const gridSize = Math.max(1, Math.min(rawGridSize, 15));
    const cellSize = context.parameters.cellSize.raw ? parseInt(context.parameters.cellSize.raw.toString()) : 100;
    
    const startIndex = Number(context.parameters.axisStartIndex?.raw) === 0 ? 0 : 1;

    const getDefaultCellColor = (row: number, col: number) => {
        if (row === gridSize - 1) return "#dff6dd";
        if (row === 0) return "#fde7e9";
        if (row + col < gridSize - 1) return "#fde7e9";
        if (row + col === gridSize - 1) return "#fff8c5";
        return "#fff8c5";
    };

    const getCellColor = (row: number, col: number): string => {
        const key = `${gridSize - row}-${col + 1}`;

        const totalCells = gridSize * gridSize;
        const configuredCells = colorConfig?.colors
            ? Object.keys(colorConfig.colors).length
            : 0;

        const isConfigComplete = configuredCells === totalCells;

        let allColorsValid = true;
        if (isConfigComplete && colorConfig?.colors[key]) {
            for (const key in colorConfig.colors) {
                const colorValue = colorConfig.colors[key];
                if (!isValidCssColor(colorValue)) {
                    allColorsValid = false;
                    console.log(`Invalid color detected: "${colorValue}" (key: ${key})`);
                    break;
                }
            }
        } else {
            allColorsValid = false;
        }
    if (allColorsValid && colorConfig?.colors[key]) {
        return colorConfig.colors[key];
    }
    return getDefaultCellColor(row, col);
};


const validRisks = risks.filter(
    (risk) => risk.Severity <= gridSize + startIndex && risk.Probability <= gridSize + startIndex && risk.Severity >= startIndex && risk.Probability >= startIndex
);

const groupedRisks = validRisks.reduce((acc, risk) => {
    const key = `${risk.Severity}-${risk.Probability}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(risk);
    return acc;
}, {} as Record<string, DPIARisk[]>);

return (
    <div
        className="risk-matrix-container"
        style={{
            width: gridSize * cellSize + 80,
            height: gridSize * cellSize + 170,
            paddingLeft: 50,
            paddingTop: 30,
        }}
    >
        {/* GRID */}
        <div style={{ position: "relative" }}>
            <RiskMatrixGrid
                gridSize={gridSize}
                cellSize={cellSize}
                getCellColor={getCellColor}
            />
            {/* Risk Bubble */}
            {Object.entries(groupedRisks).map(([key, group]) => (
                <RiskBubbleGroup key={key} group={group} gridSize={gridSize} cellSize={cellSize} startIndex={startIndex} />
            ))}
           
        </div>
        {/*  X */}
        <div
            className="risk-matrix-axis-x"
            style={{
                top: 30 + gridSize * cellSize + 6,
                width: gridSize * cellSize,
            }}
        >
            {Array.from({ length: gridSize + 1 }).map((_, i) => (
                <div className="risk-matrix-axis-x-ITEM"
                    key={i}
                    style={{
                        left: i * cellSize -1,
                        width: cellSize,
                        fontSize: 10,
                        fontWeight: 400,
                    }}
                >
                    {i + startIndex}
                </div>
            ))}
        </div>

        {/*  Y */}
        <div
            className="risk-matrix-axis-y"
            style={{
                height: gridSize * cellSize,
            }}
        >
            {Array.from({ length: gridSize + 1 }).map((_, i) => (
                <div className="risk-matrix-axis-y-item"
                    key={i}
                    style={{
                        bottom: i * cellSize ,
                        textAlign: "center",
                        fontSize: 10,
                        fontWeight: 400,
                    }}
                >
                    {i + startIndex}
                </div>
            ))}
        </div>

        {/*LABEL - PROBABILITY*/}
        <div
            className="risk-matrix-label-x"
            style={{
                left: 50 + (gridSize * cellSize) / 2,
                top: gridSize * cellSize + 60,
                fontWeight: 450,
                fontSize: 12,
                textAlign: "center",
                letterSpacing: "0.9px",
            }}
        >
            {context.parameters.xAxisLabel.raw || "PROBABILITY"}
        </div>

        {/*LABEL - IMPACT*/}
        <div
            className="risk-matrix-label-y"
            style={{
                top: 30 + (gridSize * cellSize) / 2,
                transformOrigin: "center",
                fontWeight: 450,
                fontSize: 12,
                textAlign: "center",
                letterSpacing: "0.9px",
            }}
        >
            {context.parameters.yAxisLabel.raw || "IMPACT/SEVERITY"}
        </div>
        <RiskCaption risks={validRisks} gridSize={gridSize} cellSize={cellSize} />
    </div>
);
});

RiskMatrixComponent.displayName = "RiskMatrixComponent";
export default RiskMatrixComponent;