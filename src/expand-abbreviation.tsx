import {
  Action,
  ActionPanel,
  Clipboard,
  closeMainWindow,
  getPreferenceValues,
  Icon,
  List,
  popToRoot,
  PopToRootType,
  showHUD,
  showToast,
  Toast,
} from "@raycast/api";
import { useState } from "react";
import { expandAbbreviation, type Expansion } from "./expansion";
import { moveCursor } from "./move-cursor";

function getIndent() {
  const { indentation } = getPreferenceValues<Preferences>();
  return indentation === "tab" ? "\t" : " ".repeat(Number(indentation));
}

const OUTPUT_HINT = { paste: "pastes", copy: "copies", both: "pastes and copies" };

export default function Command() {
  const { output, placeCursor } = getPreferenceValues<Preferences>();
  const [abbreviation, setAbbreviation] = useState("");
  const [expansion, setExpansion] = useState<Expansion>();
  const html = expansion?.html;

  function handleChange(text: string) {
    setAbbreviation(text);
    // Nach einer Änderung muss Enter erst wieder expandieren, statt veraltetes HTML einzufügen.
    if (text !== abbreviation) setExpansion(undefined);
  }

  async function handleExpand() {
    try {
      setExpansion(expandAbbreviation(abbreviation.trim(), getIndent()));
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Invalid Emmet abbreviation",
        message: error instanceof Error ? error.message.split("\n")[0] : String(error),
      });
    }
  }

  async function handleCopy({ html }: Expansion) {
    await Clipboard.copy(html);
    await showHUD("Copied HTML to Clipboard", { clearRootSearch: true, popToRootType: PopToRootType.Immediate });
  }

  async function handlePaste({ html, cursor }: Expansion, alsoCopy = false) {
    // Erst am Ende zur Root-Ansicht wechseln: Das beendet den Command, der Cursor muss vorher sitzen.
    await closeMainWindow({ popToRootType: PopToRootType.Suspended });
    if (alsoCopy) await Clipboard.copy(html);
    await Clipboard.paste(html);
    if (cursor && placeCursor) {
      try {
        await moveCursor(cursor);
      } catch (error) {
        console.error(error);
        await showHUD("Cursor not placed: allow Raycast under Privacy & Security → Accessibility and Automation");
      }
    }
    await popToRoot({ clearSearchBar: true });
  }

  return (
    <List
      filtering={false}
      searchText={abbreviation}
      onSearchTextChange={handleChange}
      searchBarPlaceholder="Emmet abbreviation, e.g. ul>li.item$*3"
      isShowingDetail={html !== undefined}
    >
      {abbreviation.trim() === "" ? (
        <List.EmptyView
          icon={Icon.Code}
          title="Type an Emmet abbreviation"
          description={`↵ expands, ↵ again ${OUTPUT_HINT[output]}`}
        />
      ) : (
        <List.Item
          icon={Icon.Code}
          title={abbreviation}
          subtitle={html === undefined ? "↵ to expand" : undefined}
          detail={html !== undefined && <List.Item.Detail markdown={"````html\n" + html + "\n````"} />}
          actions={
            <ActionPanel>
              {expansion === undefined ? (
                <Action title="Expand Abbreviation" icon={Icon.Wand} onAction={handleExpand} />
              ) : output === "copy" ? (
                <>
                  <Action title="Copy HTML" icon={Icon.CopyClipboard} onAction={() => handleCopy(expansion)} />
                  <Action title="Paste HTML" icon={Icon.Clipboard} onAction={() => handlePaste(expansion)} />
                </>
              ) : (
                <>
                  <Action
                    title={output === "both" ? "Paste and Copy HTML" : "Paste HTML"}
                    icon={Icon.Clipboard}
                    onAction={() => handlePaste(expansion, output === "both")}
                  />
                  <Action title="Copy HTML" icon={Icon.CopyClipboard} onAction={() => handleCopy(expansion)} />
                </>
              )}
            </ActionPanel>
          }
        />
      )}
    </List>
  );
}
