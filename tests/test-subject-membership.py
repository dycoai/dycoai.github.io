"""Subjects assigned to published notes must work without matching folders."""
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]

with tempfile.TemporaryDirectory(prefix='dycoai-subject-membership-') as directory:
    site = Path(directory)
    for folder in ('layouts', 'assets', 'static', 'data'):
        shutil.copytree(ROOT / folder, site / folder)
    shutil.copy2(ROOT / 'hugo.toml', site / 'hugo.toml')
    (site / 'content').mkdir()
    shutil.copy2(ROOT / 'content/_content.gotmpl', site / 'content/_content.gotmpl')

    def note(folder, name, subjects, draft=False):
        path = site / 'content/notes' / folder / (name + '.md')
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(
            '+++\n'
            f'title = "{name}"\ndate = 2020-01-01T00:00:00Z\n'
            f'draft = {str(draft).lower()}\ntype = "notes"\n'
            f'subjects = {subjects}\nvariation = "definition"\n'
            '+++\n\nA membership test note.\n'
        )

    note('storage', 'Alpha', '["discrete-mathematics", "Discrete Mathematics"]')
    note('algebra', 'Beta', '["algebra", "discrete-mathematics"]')
    note('storage', 'Draft', '["discrete-mathematics", "statistics"]', draft=True)
    assert not (site / 'content/notes/discrete-mathematics').exists()
    result = subprocess.run(
        ['hugo', '--source', str(site), '--enableGitInfo=false', '--noBuildLock'],
        capture_output=True, text=True,
    )
    assert result.returncode == 0, result.stdout + result.stderr
    output = site / 'public'
    overview = (output / 'subjects/index.html').read_text()

    def card(subject):
        required_classes = {'subject', 'subject-link', 'illustrated', subject}
        for match in re.finditer(r'<a\b[^>]*>.*?</a>', overview, re.S):
            opening_tag = match[0].split('>', 1)[0]
            classes = re.search(r'''\sclass\s*=\s*(["'])(.*?)\1''', opening_tag, re.S)
            if classes and required_classes.issubset(classes[2].split()):
                return match
        return None

    discrete = card('discrete-mathematics')
    assert discrete, 'Assigned subject card missing when its folder does not exist'
    assert '2 Topics' in discrete[0], discrete[0]
    assert '1 Topics' in card('algebra')[0]  # Folder and front matter count once.
    assert '1 Topics' in card('storage')[0]  # Folder-only subjects remain supported.
    assert not card('statistics'), 'A draft-only subject should have no card'
    assert not card('precalculus'), 'An empty subject should have no card'
    subject_page = (output / 'notes/discrete-mathematics/index.html').read_text()
    assert 'Alpha' in subject_page and 'Beta' in subject_page
    assert '>Draft<' not in subject_page
    for name in ('alpha', 'beta'):
        html = (output / 'notes' / name / 'index.html').read_text()
        assert re.search(
            r'<a class="topic-subject-link" href="/notes/discrete-mathematics/">'
            r'Discrete Mathematics</a>', html,
        ), 'Assigned subject label missing on ' + name
    print('Passed: folder-independent cards, counts, subject pages and note labels; '
          'duplicate assignments, folder membership, drafts and empty subjects.')
