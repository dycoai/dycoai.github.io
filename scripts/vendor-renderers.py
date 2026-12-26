#!/usr/bin/env python3
"""Refresh the checked-in browser runtimes from the exact npm lockfile."""
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def copy_assets(modules):
    target = ROOT / "static/vendor"
    target.mkdir(parents=True, exist_ok=True)
    packages = {
        "mathjax": ("mathjax-4.1.1", ["tex-chtml.js", "input", "output", "ui", "a11y", "adaptors", "sre", "LICENSE"]),
        "@mathjax/mathjax-newcm-font": ("mathjax-newcm-4.1.3", ["chtml.js", "chtml"]),
        "katex": ("katex-0.16.11", ["dist/katex.min.js", "dist/katex.min.css", "dist/fonts", "LICENSE"]),
        "pseudocode": ("pseudocode-2.4.0", ["build/pseudocode.min.js", "build/pseudocode.min.css", "LICENSE"]),
        "citation-js": ("citation-js-0.6.9", ["build/citation.js", "LICENSE.md"]),
    }
    for package, (name, paths) in packages.items():
        destination = target / name
        if destination.exists():
            shutil.rmtree(destination)
        destination.mkdir(parents=True)
        shutil.copy2(modules / package / "package.json", destination / "package.json")
        for relative in paths:
            source = modules / package / relative
            output = destination / relative
            output.parent.mkdir(parents=True, exist_ok=True)
            if source.is_dir():
                shutil.copytree(source, output)
            else:
                shutil.copy2(source, output)
    shutil.copy2(modules / "mathjax/LICENSE", target / "mathjax-newcm-4.1.3/LICENSE")
    # The page already includes the matching local KaTeX stylesheet. The npm
    # pseudocode CSS otherwise imports a second, older copy from cdnjs.
    stylesheet = target / "pseudocode-2.4.0/build/pseudocode.min.css"
    remote_import = "@import url(https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.7/katex.min.css);"
    css = stylesheet.read_text()
    if not css.startswith(remote_import):
        raise RuntimeError("Review pseudocode's KaTeX import before updating the vendored CSS")
    stylesheet.write_text(css[len(remote_import):])


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="dycoai-renderers-") as directory:
        working = Path(directory)
        for name in ("package.json", "package-lock.json"):
            shutil.copy2(ROOT / "tools/renderers" / name, working / name)
        subprocess.run(["npm", "ci", "--prefix", str(working), "--ignore-scripts", "--no-audit", "--no-fund"], check=True)
        copy_assets(working / "node_modules")
