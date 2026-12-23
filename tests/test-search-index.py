"""Verify divided search resources independently of Hugo and the live content."""
from pathlib import Path
import json
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix="dycoai-divided-search-") as directory:
    site = Path(directory)
    (site / "scripts").mkdir()
    shutil.copy2(ROOT / "scripts/build-search-index.py", site / "scripts/build-search-index.py")
    output = site / "output"
    output.mkdir()
    notes = [{"title": "Caf&eacute; sets", "url": "/notes/sets/", "subjects": ["Set Theory"],
              "variations": ["Definition"], "html": '<div class="writing-block" data-writing-block="task-instruction">Secret task</div><p>A cafe\u0301 set.</p><script>unwanted code</script>'}]

    def build(records):
        (output / "search-index.json").write_text(json.dumps({"version": 1, "notes": records}))
        subprocess.run([sys.executable, str(site / "scripts/build-search-index.py"),
                        "--destination", str(output)], check=True, capture_output=True)
        return json.loads((output / "static-search/manifest.json").read_text())

    manifest = build(notes)
    catalog = json.loads((output / manifest["catalog"].lstrip("/")).read_text())
    assert manifest["notes"] == 1 and "html" not in catalog[0]
    assert catalog[0]["title"] == "Café sets"
    body = json.loads((output / catalog[0]["bodyURL"].lstrip("/")).read_text())
    assert body == notes[0], "Lazy note body must retain the full original content"
    text = json.loads((output / catalog[0]["textURL"].lstrip("/")).read_text())["0"]
    assert "secret task" in text["included"] and "secret task" not in text["excluded"]
    assert "café" in text["included"] and "unwanted code" not in text["included"]
    postings = {}
    for group in range(128):
        postings.update(json.loads((output / (manifest["postings"] + str(group) + ".json").lstrip("/")).read_text()))
    assert postings["caf"] == [0] and postings["afé"] == [0]
    generated = list((site / "static/static-search").rglob("*.json"))
    times = {p: p.stat().st_mtime_ns for p in generated}
    assert build(notes) == manifest
    assert all(p.stat().st_mtime_ns == times[p] for p in generated), "An unchanged index must not trigger Hugo rebuilds"
    empty = build([])
    assert empty["notes"] == 0
    assert not (output / manifest["catalog"].lstrip("/")).exists(), "Removed notes must not remain in old search resources"
    assert json.loads((output / empty["catalog"].lstrip("/")).read_text()) == []
    assert all((output / (empty["postings"] + str(i) + ".json").lstrip("/")).is_file() for i in range(128))
print("Passed: metadata-only catalogue, lazy bodies, task exclusion, Unicode, repeat builds and empty corpus.")
