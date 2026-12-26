#!/usr/bin/env python3
"""Run Hugo with DyCoWrite's timezone and refresh the divided search index."""
import json
import os
from pathlib import Path
import subprocess
import sys
import hashlib
import time
import signal

root = Path(__file__).resolve().parents[1]
os.chdir(root)
config_args = ["--config", "hugo.toml,data/note_front_matter.toml"]
config = json.loads(subprocess.check_output(["hugo", "config", *config_args, "--format", "json"]))
env = dict(os.environ, TZ=config["timezone"])
args = sys.argv[1:]
command = ["hugo", *config_args, *args]
watching = bool(args and args[0] in {"server", "serve"}) or "--watch" in args or "-w" in args
building = not args or args[0].startswith("-") or args[0] == "build"
if not watching and not building:
    os.execvpe("hugo", command, env)

destination = Path(config["publishdir"])
for i, arg in enumerate(args):
    if arg.startswith("--destination="):
        destination = Path(arg.split("=", 1)[1])
    elif arg in {"--destination", "-d"}:
        destination = Path(args[i + 1])
destination = destination.resolve()
generator = [sys.executable, str(root / "scripts/build-search-index.py"), "--destination", str(destination), "--publish-only"]

if not watching:
    subprocess.run(command, env=env, check=True)
    subprocess.run(generator, env=env, check=True)
else:
    # Hugo renders to disk by default. A changed rendered index is the trigger,
    # so draft/publication rules and content rendering remain Hugo's decision.
    if "--renderToMemory" in args or "-M" in args:
        raise SystemExit("Divided search requires Hugo's default disk rendering; remove --renderToMemory.")
    started_ns = time.time_ns()
    child = subprocess.Popen(command, env=env)
    # Desktop launchers and test runners stop the wrapper with SIGTERM.
    # Forward it so an orphaned Hugo cannot keep the port or output files open.
    signal.signal(signal.SIGTERM, lambda _signum, _frame: child.terminate() if child.poll() is None else None)
    previous = None
    try:
        while child.poll() is None:
            try:
                index_file = destination / "search-index.json"
                # An old build may still be present while Hugo starts. Do not
                # publish its catalogue before this build writes the index.
                if index_file.stat().st_mtime_ns < started_ns:
                    time.sleep(0.2)
                    continue
                raw = index_file.read_bytes()
                digest = hashlib.sha256(raw).digest()
                if digest != previous:
                    json.loads(raw)  # Wait until Hugo has finished writing valid JSON.
                    subprocess.run(generator, env=env, check=True)
                    previous = digest
            except (FileNotFoundError, json.JSONDecodeError):
                pass
            time.sleep(0.5)
    except KeyboardInterrupt:
        child.terminate()
    finally:
        if child.poll() is None:
            child.terminate()
        child.wait()
    sys.exit(child.returncode if child.returncode and child.returncode > 0 else 0)
