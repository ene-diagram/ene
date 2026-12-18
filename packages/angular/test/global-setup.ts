import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

/** The Angular test runs against the ng-packagr output, so build it (and the player types it compiles against) first */
export default function setup() {
  const root = fileURLToPath(new URL("../../../", import.meta.url));
  execFileSync("pnpm", ["exec", "tsc", "-b", "packages/player"], { cwd: root, stdio: "inherit" });
  execFileSync("pnpm", ["-C", "packages/angular", "build"], { cwd: root, stdio: "ignore" });
}
