import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";

// 👉 Import your AdminDashboard component
import { AdminDashboard } from "./AdminDashboard";

export class InternalLeaderboard
  implements ComponentFramework.ReactControl<IInputs, IOutputs>
{
  private notifyOutputChanged: () => void;

  constructor() {
    // Empty constructor
  }

  public init(
    context: ComponentFramework.Context<IInputs>,
    notifyOutputChanged: () => void,
    state: ComponentFramework.Dictionary
  ): void {
    this.notifyOutputChanged = notifyOutputChanged;
  }

  public updateView(
    context: ComponentFramework.Context<IInputs>
  ): React.ReactElement {
    // In Canvas App, data is a JSON string
    const rawData = context.parameters.data.raw!;
    let bids: {
      bidId: string;
      contractorAlias: string;
      amount: number;
    }[] = [];

    if (rawData) {
      try {
        const parsed = JSON.parse(rawData);
        // If your Canvas app sends an array of objects
        bids = parsed.map((rec: any) => ({
          bidId: rec.bidId ?? rec.id ?? rec.cr97b_bidid ?? "",
          contractorAlias: rec.contractorAlias ?? rec.cr97b_name ?? "",
          amount: rec.amount ?? rec.cr97b_amount ?? 0,
        }));
      } catch (e) {
        console.error("Failed to parse data from Canvas App:", e);
      }
    }

    return React.createElement(
      FluentProvider,
      { theme: webLightTheme },
      React.createElement(AdminDashboard, {
        totalViewers: bids.length,
        isExpired: false,
      })
    );
  }

  public getOutputs(): IOutputs {
    return {};
  }

  public destroy(): void {
    // Cleanup logic if needed
  }
}
