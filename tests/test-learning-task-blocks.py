"""Integration checks for distinct prompt/task types and published-note migration."""
from pathlib import Path
import os, re, subprocess, tempfile, csv, io

site = Path(__file__).resolve().parents[1]
fixture = '''+++
title = "Writing block types"
subjects = ["algebra"]
+++

[task-instruction]
Original prompt body.
[/task-instruction]

[learning-task]
Concise learning objective.
[/learning-task]

[task-instruction title="Task Instruction - Universal"]
Custom prompt body.
[/task-instruction]

[learning-task title="Custom learning title"]
Custom learning body.
[/learning-task]

{{< task-instruction >}}Native prompt.{{< /task-instruction >}}

{{< learning-task >}}Native learning task.{{< /learning-task >}}

{{< writing-block kind="learning-task" >}}Generic learning task.{{< /writing-block >}}

```text
[learning-task]
Literal code example.
[/learning-task]
```
'''
for theme in (site,):
    with tempfile.TemporaryDirectory(prefix='dycoai-block-types-') as tmp:
        work = Path(tmp)
        (work/'content/notes').mkdir(parents=True)
        (work/'content/notes/writing-block-types.md').write_text(fixture)
        subprocess.run(['hugo', '--source', str(theme), '--contentDir', str(work/'content'), '--destination', str(work/'public'), '--cacheDir', str(work/'cache'), '--baseURL', 'http://localhost/', '--noBuildLock'], env=dict(os.environ, HUGO_ENABLEGITINFO='false', HUGO_RESOURCEDIR=str(work/'resources')), check=True, capture_output=True)
        html = (work/'public/notes/writing-block-types/index.html').read_text()
        assert html.count('data-writing-block="task-instruction"') == 3, theme
        assert html.count('data-writing-block="learning-task"') == 4, theme
        for title in ('Task Instruction', 'Learning Task', 'Task Instruction - Universal', 'Custom learning title'):
            assert f'<span>{title}</span>' in html, (theme, title)
        assert 'Literal code example.' in html
        print('PASS: default/custom headings, bracket tags, direct/native/generic shortcodes, literal code:', theme)

# Compare to HEAD: only delimiter names may change in migrated notes.
count = notes = 0
published = csv.DictReader(io.StringIO(subprocess.check_output(['hugo', 'list', 'published'], cwd=site, text=True)))
for row in published:
    if row['kind'] != 'page' or not row['path'].startswith('content/notes/'):
        continue
    p = site / row['path']
    data = p.read_bytes()
    assert not re.search(rb'\[task-instruction\b[^\]\n]*title="Learning Task"', data), p
    if b'[learning-task' not in data:
        continue
    baseline = subprocess.check_output(['git', 'show', 'HEAD:'+str(p.relative_to(site))], cwd=site)
    restored = data.replace(b'[learning-task', b'[task-instruction').replace(b'[/learning-task]', b'[/task-instruction]')
    assert restored == baseline, p
    count += data.count(b'[learning-task')
    notes += 1
print(f'PASS: {count} migrated blocks in {notes} published notes retain exact wording and other content.')
