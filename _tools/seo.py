"""Run from the project root before committing new public pages."""
from pathlib import Path
import os, re, json, xml.etree.ElementTree as ET
from html.parser import HTMLParser

class Canonical(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.url = attrs['href']

base = 'https://launcheros-premium.github.io/'
root = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
tag = '<script defer src="/analytics.js"></script>'
mid = os.getenv('GA4_MEASUREMENT_ID', '')
if mid and not re.fullmatch('G-[A-Z0-9]+', mid):
    raise ValueError('Invalid GA4 measurement ID')
for path in sorted(Path('.').glob('*.html')):
    if path.name == '404.html' or re.fullmatch(r'google[a-f0-9]+\.html', path.name):
        continue
    source = path.read_text(encoding='utf8')
    parser = Canonical()
    parser.feed(source)
    expected = base + ('' if path.name == 'index.html' else path.name)
    if parser.url != expected:
        raise ValueError(str(path))
    ET.SubElement(ET.SubElement(root, 'url'), 'loc').text = expected
    updated = source.replace(tag, '')
    if mid:
        updated = updated.replace('</head>', tag + '</head>')
    if updated != source:
        path.write_text(updated, encoding='utf8')
ET.indent(root)
Path('sitemap.xml').write_bytes(('<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding='unicode') + '\n').encode())
if mid:
    js = Path('_tools/analytics.template').read_text(encoding='utf8')
    Path('analytics.js').write_text(js.replace('MEASUREMENT_ID', json.dumps(mid)), encoding='utf8')
