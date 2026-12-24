"""Check excerpt boundaries using Hugo's actual template implementation."""
from pathlib import Path
import json
import shutil
import subprocess
import tempfile

BASE = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix='dycoai-excerpt-test-') as directory:
    site = Path(directory)
    (site / 'layouts/_partials/notes').mkdir(parents=True)
    (site / 'data').mkdir()
    (site / 'content').mkdir()
    (site / 'hugo.toml').write_text('baseURL = "http://localhost/"\ndisableKinds = ["RSS", "sitemap", "taxonomy", "term"]\n')
    shutil.copy2(BASE / 'layouts/_partials/notes/excerpt.html', site / 'layouts/_partials/notes/excerpt.html')
    cases = []
    for opening, closing in [('\\(', '\\)'), ('\\[', '\\]'), ('$', '$'), ('$$', '$$')]:
        formula = opening + 'x_1 + x_2 + x_3 + x_4' + closing
        cases.append({'input': 'Intro ' * 30 + formula + ' more text ' * 30, 'formula': formula})
    cases.extend([{'input': 'Short excerpt.'}, {'input': '中文 résumé ' * 60}])
    (site / 'data/cases.json').write_text(json.dumps(cases))
    (site / 'layouts/home.html').write_text('{{ $out := slice }}{{ range site.Data.cases }}{{ $out = $out | append (partial "notes/excerpt.html" .input) }}{{ end }}{{ $out | jsonify | safeHTML }}')
    subprocess.run(['hugo', '--source', str(site), '--noBuildLock'], check=True, capture_output=True, text=True)
    outputs = json.loads((site / 'public/index.html').read_text())
    for case, output in zip(cases, outputs):
        if 'formula' in case:
            assert case['formula'] in output, output
            assert output.endswith(' …'), output
        elif case['input'] == 'Short excerpt.':
            assert output == case['input']
        else:
            assert output.endswith(' …') and '�' not in output
    print('Passed: complete inline/display TeX and dollar delimiters at cutoff, short excerpts, Unicode.')
