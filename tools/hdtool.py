"""Read, resolve and tidy the JSON block of sprites-hd.js (one sprite row per line).

Looks whose id starts with '_' are shared bases: a look with "base": "_coat" takes the
base's parts and poses, and its own parts replace any with the same name.
A pose layer naming a part the look doesn't have is skipped. A part may carry "off": [x, y].
"""
import json, os, re

P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sprites-hd.js')


def load():
    s = open(P, encoding='utf-8').read()
    m = re.search(r'/\*JSON\*/(.*?)/\*END\*/', s, re.S)
    return s, m, json.loads(m.group(1))


def resolve(d, cid):
    look = d[cid]
    base = d.get(look.get('base'), {})
    out = dict(look)
    out['parts'] = {**base.get('parts', {}), **look.get('parts', {})}
    out['poses'] = {**base.get('poses', {}), **look.get('poses', {})}
    return out


def fmt(d):
    J = json.dumps
    out = ['{']
    looks = list(d.items())
    for li, (cid, L) in enumerate(looks):
        out.append(f'  {J(cid)}: {{')
        sections = []
        if 'colors' in L:
            items = list(L['colors'].items())
            lines = ['      ' + ', '.join(f'{J(k)}: {J(v)}' for k, v in items[i:i + 6]) for i in range(0, len(items), 6)]
            sections.append('    "colors": {\n' + ',\n'.join(lines) + '\n    }')
        for k in [k for k in L if k not in ('colors', 'parts', 'poses')]:
            sections.append(f'    {J(k)}: {J(L[k])}')
        if 'parts' in L:
            ps = []
            for pn, part in L['parts'].items():
                extra = ''.join(f', {J(k)}: {J(v)}' for k, v in part.items() if k != 'rows')
                ps.append(f'      {J(pn)}: {{{extra[1:] + "," if extra else ""} "rows": [\n' +
                          ',\n'.join('        ' + J(r) for r in part['rows']) + '\n      ] }')
            sections.append('    "parts": {\n' + ',\n'.join(ps) + '\n    }')
        if 'poses' in L:
            qs = []
            for qn, q in L['poses'].items():
                qs.append(f'      {J(qn)}: {{ "size": {J(q["size"])}, "foot": {J(q["foot"])}, "layers": [\n' +
                          ',\n'.join('        ' + J(l) for l in q['layers']) + '\n      ] }')
            sections.append('    "poses": {\n' + ',\n'.join(qs) + '\n    }')
        out.append(',\n'.join(sections))
        out.append('  }' + (',' if li < len(looks) - 1 else ''))
    out.append('}')
    return '\n'.join(out)


def save(s, m, d):
    s = s[:m.start(1)] + fmt(d) + s[m.end(1):]
    open(P, 'w', encoding='utf-8').write(s)
