import * as React from "react";
import { IInputs } from "./generated/ManifestTypes";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { useDataverse } from "./hook/useDataverse";
import { PCFContext } from "./context/pcf-context";
import RiskMatrixComponent from "./components/RiskMatrixComponent";
import { DPIARisk } from "./interfaces/DPIARisk";
import { useMemo } from "react";

interface IProps {
  context: ComponentFramework.Context<IInputs>;
}
export const App = ({ context }: IProps) => {
  const { risks, colorConfig } = useDataverse(context);

  const staticRisks: DPIARisk[] = [
    { id: "R01", Severity: 5, Probability: 4, Description: "Unauthorized access", Color: "#d13438" },
    { id: "R02", Severity: 4, Probability: 2, Description: "Failed backup", Color: "#ca5010" },
    { id: "R03", Severity: 2, Probability: 3, Description: "Excess data retention", Color: "#0078d4" },
    { id: "R04", Severity: 3, Probability: 3, Description: "Consent not recorded", Color: "#8764b8" },
    { id: "R05", Severity: 4, Probability: 1, Description: "Unsafe data transfer", Color: "#4cc2ff" },
    { id: "R06", Severity: 3, Probability: 3, Description: "Human error", Color: "#107c10" },
    { id: "R07", Severity: 3, Probability: 2, Description: "Phishing attack" },
  ]

  const staticColorConfig = {
    colors: {
      "4-1": "#fff4ce", "4-2": "#fed9cc", "4-3": "#fde7e9", "4-4": "#f4bfbf",
      "3-1": "#dff6dd", "3-2": "#fff4ce", "3-3": "#fed9cc", "3-4": "#fde7e9",
      "2-1": "#dff6dd", "2-2": "#dff6dd", "2-3": "#fff4ce", "2-4": "#fed9cc",
      "1-1": "#dff6dd", "1-2": "#dff6dd", "1-3": "#dff6dd", "1-4": "#fff4ce",
    }
  };

  return (
    <FluentProvider theme={webLightTheme} style={{ width: "100%" }}>
      <PCFContext.Provider value={{ context }}>
        <div style={{ display: "flex", justifyContent: "center", padding: "10px" }}>
          <RiskMatrixComponent risks={risks} colorConfig={colorConfig} />
        </div>
      </PCFContext.Provider>
    </FluentProvider>
  );
}
