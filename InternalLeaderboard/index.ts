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
    // Later, you can map context properties → props dynamically
    return React.createElement(
      FluentProvider,
      { theme: webLightTheme },
      React.createElement(AdminDashboard, {
        totalViewers: 42, // 🔧 sample mock data for now
        isExpired: false, // 🔧 you can bind this later to your data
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
