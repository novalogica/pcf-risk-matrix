import * as React from "react";

interface IProps {
    gridSize: number;
    cellSize: number;
    getCellColor: (row: number, col: number) => string | undefined;
}

const RiskMatrixGrid: React.FC<IProps> = ({ gridSize, cellSize, getCellColor }) => {
    return (
        <div
            className="risk-matrix-grid"
            style={{
                gridTemplateColumns: `repeat(${gridSize}, ${cellSize}px)`,
                gridTemplateRows: `repeat(${gridSize}, ${cellSize}px)`,
                width: gridSize * cellSize,
                height: gridSize * cellSize,
            }}
        >
            {Array.from({ length: gridSize * gridSize }).map((_, index) => {
                const row = Math.floor(index / gridSize);
                const col = index % gridSize;
                return (
                    <div
                        key={index}
                        style={{
                            width: cellSize,
                            height: cellSize,
                            backgroundColor: getCellColor(row, col),
                            border: "1px solid #ddd",
                        }}
                    />
                );
            })}
        </div>
    );
};

RiskMatrixGrid.displayName = "RiskMatrixGrid";
export default RiskMatrixGrid;