"""Publishing refreshes cards and search without watching generated search files."""
from pathlib import Path
import json
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.request

ROOT = Path(__file__).resolve().parents[1]


def wait_for(check, seconds=45):
    start = time.monotonic()
    while time.monotonic() - start < seconds:
        try:
            if check():
                return time.monotonic() - start
        except (OSError, ValueError, KeyError):
            pass
        time.sleep(0.1)
    raise AssertionError('Timed out waiting for the local build')


def note(title, body):
    return f'+++\ntitle = "{title}"\ndate = 2020-01-01T00:00:00Z\ndraft = false\nvariation = "definition"\n+++\n\n{body}\n'


with tempfile.TemporaryDirectory(prefix='dycoai-watch-') as directory:
    site = Path(directory)
    for name in ('layouts', 'assets', 'static', 'data', 'scripts'):
        shutil.copytree(ROOT / name, site / name)
    shutil.copy2(ROOT / 'hugo.toml', site / 'hugo.toml')
    notes = site / 'content/notes'
    original_count = 0
    if '--full-corpus' in sys.argv:
        shutil.copytree(ROOT / 'content', site / 'content')
        original_count = len(json.loads((ROOT / 'public/search-index.json').read_text())['notes'])
    else:
        notes.mkdir(parents=True)
        shutil.copy2(ROOT / 'content/_content.gotmpl', site / 'content/_content.gotmpl')
    initial_count = original_count + 9
    for i in range(9):
        (notes / f'note-{i}.md').write_text(note(f'Note {i}', f'Original body {i}'))
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        port = sock.getsockname()[1]
    log_path = site / 'server.log'
    with log_path.open('w') as log:
        process = subprocess.Popen(['python3', 'scripts/hugo.py', 'server', '--port', str(port), '--enableGitInfo=false', '--buildFuture'], cwd=site, stdout=log, stderr=subprocess.STDOUT)
        origin = f'http://localhost:{port}'

        def get(path):
            with urllib.request.urlopen(origin + path, timeout=2) as response:
                return response.read().decode()

        def catalogue():
            html = get('/')
            return json.loads(re.search(r'<script[^>]*data-feed-catalog>(.*?)</script>', html, re.S).group(1))

        def search_count():
            return json.loads(get('/static-search/manifest.json'))['notes']

        try:
            wait_for(lambda: len(catalogue()) == initial_count and search_count() == initial_count)
            count = log_path.read_text().count('Change detected, rebuilding site')
            staging = notes / 'new-note.md.crswap'
            staging.write_text(note('New note', 'Newly published body').replace('2020-01-01', '2060-01-01'))
            time.sleep(1)
            assert log_path.read_text().count('Change detected, rebuilding site') == count, 'Staging files caused a rebuild'
            published_at = time.monotonic()
            staging.rename(notes / 'new-note.md')
            homepage_ready = wait_for(lambda: len(catalogue()) == initial_count + 1)
            assert catalogue()[0]['search'] == 'new note', 'The new publication is not first on the homepage'
            assert 'Newly published body' in get('/'), 'The new card is missing from the homepage fallback'
            wait_for(lambda: search_count() == initial_count + 1)
            publication = time.monotonic() - published_at
            assert 'Newly published body' in get('/notes/new-note/')
            time.sleep(2)
            rebuilt = log_path.read_text().count('Change detected, rebuilding site') - count
            assert rebuilt == 1, f'One publication triggered {rebuilt} rebuilds'
            before = next(n for n in catalogue() if n['search'] == 'note 0')['resource']
            (notes / 'note-0.md').write_text(note('Updated note zero', 'Changed body and preview'))
            wait_for(lambda: any(n['search'] == 'updated note zero' and n['resource'] != before for n in catalogue()))
            updated = next(n for n in catalogue() if n['search'] == 'updated note zero')
            assert 'Changed body and preview' in json.loads(get(updated['resource']))['content']
            (notes / 'new-note.md').unlink()
            wait_for(lambda: len(catalogue()) == initial_count and search_count() == initial_count)
            print(f'Passed: ignored staging files, one publication rebuild, current search/cards, edited preview invalidation, deletion; {initial_count} starting notes; homepage ready in {homepage_ready:.2f}s, search ready in {publication:.2f}s.')
        finally:
            process.terminate()
            try:
                process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()
