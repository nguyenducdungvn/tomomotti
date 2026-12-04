# -*- coding: utf-8 -*-
"""Lập mục lục hỏi đáp cho tomomotti.com.

Chạy sau mỗi lần thêm hoặc sửa bài:  python3 tools/lap-muc-luc.py
Đọc thẻ <meta name="tmmt:*"> trong mọi bai/*.html, rồi ghi:
  data/hoi-dap.json   mục lục để tìm kiếm (trang chủ + trang Hỏi đáp)
  sitemap.xml         cho Google
  index.html          khối "Mới nhất" giữa hai dấu <!--MOI-NHAT--> ... <!--/MOI-NHAT-->
Xem quy ước đầy đủ trong docs/to-chuc-du-lieu.md
"""
import glob, html, json, os, re, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://tomomotti.com/'

def bo_dau(s):
    s = unicodedata.normalize('NFD', s.lower()).replace('đ', 'd')
    s = ''.join(ch for ch in s if unicodedata.category(ch) != 'Mn')
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()

def meta(h, name, attr='name'):
    m = re.search(r'<meta %s="%s" content="([^"]*)"' % (attr, re.escape(name)), h)
    return html.unescape(m.group(1)) if m else ''

def chu(h):
    return html.unescape(re.sub(r'<[^>]+>', ' ', h))

items = []
for f in sorted(glob.glob(os.path.join(ROOT, 'bai', '*.html'))):
    h = open(f, encoding='utf-8').read()
    if 'tmmt:cat' not in h:
        continue
    slug = os.path.basename(f)[:-5]
    title = re.sub(r'\s*·\s*Tò Mò Một Tí\s*$', '', html.unescape(re.search(r'<title>(.*?)</title>', h, re.S).group(1)))
    tags = [t.strip() for t in meta(h, 'tmmt:tags').split(',') if t.strip()]
    desc = meta(h, 'description')
    heads = ' '.join(chu(x) for x in re.findall(r'<h3>(.*?)</h3>', h))
    tier1 = chu((re.search(r'Tầng 1 · Dễ hiểu</span>(.*?)</div>', h, re.S) or re.search(r'()', '')).group(1))[:600]
    items.append(dict(
        id=slug, u='bai/%s.html' % slug, t=title, d=desc, c=meta(h, 'tmmt:cat'), g=tags,
        n=meta(h, 'tmmt:date'), e=meta(h, 'tmmt:emoji') or '❓', a=meta(h, 'tmmt:age') == '18',
        k=bo_dau(' '.join([title, ' '.join(tags), desc, heads, tier1]))))
items.sort(key=lambda x: (x['n'], x['id']), reverse=True)
cats = sorted({i['c'] for i in items})
json.dump({'v': 1, 'cap_nhat': items[0]['n'] if items else '', 'chu_de': cats, 'bai': items},
          open(os.path.join(ROOT, 'data', 'hoi-dap.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '<url><loc>%s</loc></url>' % SITE, '<url><loc>%shoi-dap.html</loc></url>' % SITE]
sm += ['<url><loc>%s%s</loc><lastmod>%s</lastmod></url>' % (SITE, i['u'], i['n']) for i in items]
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write('\n'.join(sm + ['</urlset>', '']))

e = html.escape
cards = ''.join('\n<a class="card" href="%s"><div class="em">%s</div><div><div class="q">%s%s</div><div class="s">%s</div></div></a>' % (
    i['u'], i['e'], e(i['t']), ' <span class="age">18+</span>' if i['a'] else '', e(i['d'][:140])) for i in [x for x in items if not x['a']][:6])
p = os.path.join(ROOT, 'index.html'); h = open(p, encoding='utf-8').read()
h = re.sub(r'<!--MOI-NHAT-->.*?<!--/MOI-NHAT-->', lambda m: '<!--MOI-NHAT-->' + cards + '\n<!--/MOI-NHAT-->', h, flags=re.S)
open(p, 'w', encoding='utf-8').write(h)
print('%d bài, %d chủ đề' % (len(items), len(cats)))
