"""Exercise author precedence using Hugo and the actual author partial."""
from pathlib import Path
from html.parser import HTMLParser
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]

class Byline(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text, self.links = [], []
    def handle_data(self, data):
        self.text.append(data)
    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.links.append(dict(attrs)['href'])

CASES = [
    ('missing', '', 'Author: Mengyao Zhu', ['https://example.com/site']),
    ('empty', 'author = ""\nauthor_url = ""\nauthors = []', 'Author: Mengyao Zhu', ['https://example.com/site']),
    ('name-only', 'author = "Guest Writer"', 'Author: Guest Writer', []),
    ('url-only', 'author_url = "https://example.com/note"', 'Author: Mengyao Zhu', ['https://example.com/note']),
    ('both', 'author = "Guest Writer"\nauthor_url = "https://example.com/guest"', 'Author: Guest Writer', ['https://example.com/guest']),
    ('multiple', 'author = "Ignored"\nauthor_url = "https://example.com/ignored"\nauthors = [{name = "Mengyao Zhu", url = ""}, {name = "Guest Writer", url = "https://example.com/guest"}]', 'Authors: Mengyao Zhu, Guest Writer', ['https://example.com/guest']),
    ('blank-list', 'author = "Guest Writer"\nauthors = [{name = " ", url = ""}]', 'Author: Guest Writer', []),
    ('escaping', 'author = "<Guest & Writer>"', 'Author: <Guest & Writer>', []),
]

with tempfile.TemporaryDirectory(prefix='dycoai-authors-') as directory:
    site = Path(directory)
    (site / 'content').mkdir()
    (site / 'layouts/_default').mkdir(parents=True)
    (site / 'layouts/_partials/notes').mkdir(parents=True)
    shutil.copy2(ROOT / 'layouts/_partials/notes/authors.html', site / 'layouts/_partials/notes/authors.html')
    (site / 'layouts/_default/single.html').write_text('{{ partial "notes/authors.html" . }}')
    config = '[params]\nauthor = "Mengyao Zhu"\nauthor_url = "https://example.com/site"\n'
    (site / 'hugo.toml').write_text(config)
    for name, fields, _, _ in CASES:
        (site / 'content' / (name + '.md')).write_text('+++\ntitle = "Test"\n' + fields + '\n+++\n')
    def build():
        result = subprocess.run(['hugo', '--source', str(site), '--noBuildLock'], capture_output=True, text=True)
        assert result.returncode == 0, result.stderr
    build()
    for name, _, expected, links in CASES:
        html = (site / 'public' / name / 'index.html').read_text()
        parsed = Byline()
        parsed.feed(html)
        assert ' '.join(''.join(parsed.text).split()) == expected, (name, html)
        assert parsed.links == links, (name, parsed.links)
        if name == 'escaping':
            assert '<Guest' not in html
    (site / 'hugo.toml').write_text('[params]\nauthor = ""\nauthor_url = ""\n')
    shutil.rmtree(site / 'public')
    build()
    output = site / 'public/missing/index.html'
    assert not output.exists() or not output.read_text().strip()
    print('Passed 9 author cases: defaults, empty fields, overrides, multiple authors, escaping, and no author.')
