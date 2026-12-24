import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { CursorMove } from "./expansion";

const KEY = { left: 123, right: 124, up: 126 };

/**
 * Geht zeilenweise nach oben und dann vom Zeilenende nach links. So stimmt die Position auch,
 * wenn der Editor den eingefügten Code neu einrückt.
 */
export function buildScript({ up, left, select }: CursorMove): string {
  return [
    "delay 0.15", // Die App muss das Einfügen erst verarbeitet haben.
    'tell application "System Events"',
    `repeat ${up} times`,
    `key code ${KEY.up}`,
    "end repeat",
    ...(up > 0 ? [`key code ${KEY.right} using command down`] : []),
    `repeat ${left} times`,
    `key code ${KEY.left}`,
    "end repeat",
    `repeat ${select} times`,
    `key code ${KEY.left} using shift down`,
    "end repeat",
    "end tell",
  ].join("\n");
}

export async function moveCursor(move: CursorMove) {
  await promisify(execFile)("/usr/bin/osascript", ["-e", buildScript(move)]);
}
