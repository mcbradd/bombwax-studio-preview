import hashlib
import json
import subprocess
from urllib.request import urlopen
base = 'https://mcbradd.github.io/bombwax-studio-preview/'
files = ['index.html', 'styles.css', 'script.js', 'assets/logo.svg', 'assets/ring-sample.png', 'assets/concept-rings.webp', 'assets/bombwax-swallows.webp', 'assets/fonts/archivo-black.ttf', 'assets/fonts/manrope.ttf']
results = []
for name in files:
    expected = subprocess.check_output(['git', 'show', 'HEAD:public/' + name])
    with urlopen(base + name, timeout=30) as response:
        actual = response.read()
        status = response.status
    match = hashlib.sha256(actual).digest() == hashlib.sha256(expected).digest()
    results.append({'file': name, 'status': status, 'matches_committed_source': match})
    if not match:
        raise SystemExit('Live mismatch: ' + name)
print(json.dumps(results, indent=2))
