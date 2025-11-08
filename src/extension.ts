import * as vscode from "vscode";
import { convertToGo } from "./converter";

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand("toGoAi.convert", async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage("No active editor!");
      return;
    }

    const jsCode = editor.document.getText();

    vscode.window.showInformationMessage("Converting to Go... ⏳");

    try {
      const goCode = await convertToGo(jsCode);

      const doc = await vscode.workspace.openTextDocument({
        content: goCode,
        language: "go",
      });
      await vscode.window.showTextDocument(doc);
      vscode.window.showInformationMessage("✅ Conversion completed!");
    } catch (err: any) {
      vscode.window.showErrorMessage("❌ Conversion failed: " + err.message);
    }
  });

  context.subscriptions.push(disposable);
}

export function deactivate() { }
