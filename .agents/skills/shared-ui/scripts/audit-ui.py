#!/usr/bin/env python3
"""Read-only check of the Lost & Found shared UI foundation."""
import argparse
import json
from pathlib import Path

REQUIRED = {"react", "@ui-sdk/react", "@ui-sdk/core", "tailwindcss", "@tailwindcss/vite", "geist", "@phosphor-icons/react"}
TOKENS = {"canvas", "bg", "surface", "popover", "hover", "text", "muted", "focus", "field-inset", "green"}
COMPETING = ("@radix-ui/", "@mui/", "@headlessui/", "antd", "lucide-react")

def audit(root):
    client = root / "client" if (root / "client/package.json").is_file() else root
    fail, warn = [], []
    manifest = client / "package.json"
    if not manifest.is_file():
        return {"client": str(client), "failures": ["Missing package.json"], "warnings": []}
    pkg = json.loads(manifest.read_text())
    dep = set(pkg.get("dependencies", {})) | set(pkg.get("devDependencies", {}))
    for d in sorted(REQUIRED - dep):
        fail.append("Missing mandatory stack dependency: " + d)
    competing = sorted(d for d in dep if any(d == x or d.startswith(x) for x in COMPETING))
    if competing:
        warn.append("Potential parallel component/icon dependencies; verify team justification: " + ", ".join(competing))
    css = client / "src/index.css"
    if css.is_file():
        t = css.read_text()
        for name in sorted(TOKENS):
            if f"--{name}:" not in t:
                fail.append("Missing shared semantic token: --" + name)
        if "prefix(spi)" not in t:
            fail.append("Missing existing Tailwind spi: prefix")
        if "@ui-sdk/core/layer.css" not in t:
            warn.append("Check UI SDK layer integration against installed version and team proposal")
        if ":focus-visible" not in t:
            warn.append("Check shared focus visibility")
    else:
        fail.append("Shared src/index.css not found")
    for c in ["Button.jsx", "SearchBox.jsx"]:
        if not (client / "src/components" / c).is_file():
            fail.append("Missing proposed shared component: " + c)
    if not all(k in pkg.get("scripts", {}) for k in ["test", "build"]):
        warn.append("Expected test/build scripts not both declared")
    return {"client": str(client), "failures": fail, "warnings": warn,
            "scope": "Static foundation audit only; run visual/interaction and build tests separately."}

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("root", type=Path)
    args = p.parse_args()
    out = audit(args.root)
    print(json.dumps(out, indent=2))
    raise SystemExit(bool(out["failures"]))

if __name__ == "__main__":
    main()
