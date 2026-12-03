import { useState, useEffect, useMemo, useRef } from "react";
import { IInputs } from "../generated/ManifestTypes";
import { XrmService } from "./service";
import { DPIARisk } from "../interfaces/DPIARisk";
import { ColorConfig } from "../interfaces/ColorConfig";

export const useDataverse = (context: ComponentFramework.Context<IInputs>) => {
  const [risks, setRisks] = useState<DPIARisk[]>([]);
  const [colorConfig, setColorConfig] = useState<ColorConfig | null>(null);
  const dataset = context.parameters.dataset;
  const startIndex = Number(context.parameters.axisStartIndex?.raw) === 0 ? 0 : 1;

  useEffect(() => {
    if (!dataset || !dataset.records) return;

    if (context.parameters.dataset.paging != null && context.parameters.dataset.paging.hasNextPage == true) {
      context.parameters.dataset.paging.loadNextPage();
      return;
    }

    const mapped = Object.values(dataset.records).map((r) => ({ 
      id: r.getValue(context.parameters.idFieldSchemaName.raw ?? "") as string, 
      Severity: Number(r.getValue(context.parameters.severityFieldSchemaName.raw ?? "")), 
      Probability: Number(r.getValue(context.parameters.probabilityFieldSchemaName.raw ?? "")), 
      Description: r.getValue(context.parameters.descriptionFieldSchemaName.raw ?? "") as string,
      Color: r.getValue(context.parameters.colorFieldSchemaName?.raw ?? "") as string
    }
  )); 
        
    const validRisks = mapped.filter((r) => r.Severity >= startIndex && r.Probability >= startIndex);

    setRisks(validRisks);
  }, [dataset, dataset.records])

  useEffect(() => {
    const raw = context.parameters.cellColorConfiguration?.raw;
    if (!raw || raw.trim() === "") {
      return;
    }
    try {
      const parsedJson = JSON.parse(raw);
      if (parsedJson && typeof parsedJson.colors === "object") {
        setColorConfig(parsedJson as ColorConfig);
      } else {
        console.log("CellColorsConfig invalid");
      }
     } catch (e) {
      console.log("Invalid json")
     }
    }, [context.parameters.cellColorConfiguration.raw]
);
  
  return { risks, colorConfig };
};
