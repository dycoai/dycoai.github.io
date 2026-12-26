"""Static pagination must contain distinct four-note slices without JavaScript."""
from html.parser import HTMLParser
from pathlib import Path
import json
import math
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]


class FeedHTML(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.notes = []
        self.previews = []
        self.links = []
        self.active = None
        self.in_active = False
        self.default_size = None
        self.initial_page = None
        self.note_count = 0
        self.catalog_text = ''
        self.in_catalog = False
        self.feed(html)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if 'data-note' in attrs:
            self.note_count += 1
        if 'data-feed-catalog' in attrs:
            self.in_catalog = True
        if 'data-default-page-size' in attrs:
            self.default_size = int(attrs['data-default-page-size'])
        if 'data-initial-page' in attrs:
            self.initial_page = int(attrs['data-initial-page'])
        if 'hidden' not in attrs:
            if 'data-note' in attrs:
                self.notes.append(attrs['data-topic'])
            if 'data-content-note' in attrs:
                self.previews.append(attrs['data-topic'])
        if tag == 'a':
            self.links.append(attrs.get('href'))
        if attrs.get('aria-current') == 'page' and 'page-num' in attrs.get('class', '').split():
            self.in_active = True

    def handle_data(self, text):
        if self.in_catalog:
            self.catalog_text += text
        if self.in_active and text.strip():
            self.active = int(text.strip())

    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_catalog = False
        if tag in ('span', 'a'):
            self.in_active = False


with tempfile.TemporaryDirectory(prefix='dycoai-pagination-fallback-') as directory:
    site = Path(directory)
    for folder in ('layouts', 'assets', 'static', 'data'):
        shutil.copytree(ROOT / folder, site / folder)
    shutil.copy2(ROOT / 'hugo.toml', site / 'hugo.toml')
    (site / 'content/notes').mkdir(parents=True)
    shutil.copy2(ROOT / 'content/_content.gotmpl', site / 'content/_content.gotmpl')
    total = 49  # Includes a partial last page and routes beyond the ten-note limit.
    for number in range(total):
        (site / f'content/notes/note-{number:02}.md').write_text(
            f'+++\ntitle = "Note {number:02}"\ndate = 2020-01-01T00:00:00Z\n'
            f'topic_id = "note-{number:02}"\nvariation = "definition"\n+++'
            '\n\nA pagination test note.\n'
        )
    subprocess.run(
        ['hugo', '--source', str(site), '--enableGitInfo=false', '--noBuildLock'],
        check=True, capture_output=True, text=True,
    )
    output = site / 'public'
    last_page = math.ceil(total / 4)
    seen = set()
    for number in range(1, last_page + 1):
        path = output / ('index.html' if number == 1 else f'notes/{number}/index.html')
        page = FeedHTML(path.read_text())
        assert page.default_size == 10, 'Browser default must remain ten'
        assert page.initial_page == page.active == number, path
        assert len(page.notes) == min(4, total - (number - 1) * 4), path
        assert page.note_count == len(page.notes), 'Hidden notes must not inflate each HTML page'
        catalog = json.loads(page.catalog_text)
        assert len(catalog) == total, 'Filtering must retain the complete note catalogue'
        for item in catalog:
            resource = output / item['resource'].lstrip('/')
            card = json.loads(resource.read_text())
            assert 'data-note' in card['row'] and 'data-content-note' in card['content']
            assert 'data-note-preview-source' in card['content'], 'Exact previews must be retained'
        assert page.previews == page.notes, 'Preview and list slices must agree'
        assert not seen.intersection(page.notes), 'Fallback pages repeat notes'
        seen.update(page.notes)
        if number > 1:
            previous = '/' if number == 2 else f'/notes/{number - 1}/'
            assert previous in page.links, 'Previous link missing'
        if number < last_page:
            assert f'/notes/{number + 1}/' in page.links, 'Next link missing'
    assert len(seen) == total, 'Fallback pagination must cover every note once'
    assert not (output / f'notes/{last_page + 1}/index.html').exists()
    assert 'url=https://www.dycoai.com/' in (output / 'notes/1/index.html').read_text()
    print('Passed: distinct four-note fallback pages, partial last page, accurate '
          'links and indicators, matching previews, ten-note browser default, page-one alias.')
