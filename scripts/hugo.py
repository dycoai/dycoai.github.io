#!/usr/bin/env python3
"""Run Hugo using the same timezone configuration as DyCoWrite."""
import json
import os
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
os.chdir(root)
config_args = ["--config", "hugo.toml,data/note_front_matter.toml"]
config = json.loads(subprocess.check_output(["hugo", "config", *config_args, "--format", "json"]))
env = dict(os.environ, TZ=config["timezone"])
os.execvpe("hugo", ["hugo", *config_args, *sys.argv[1:]], env)
