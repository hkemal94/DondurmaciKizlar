# GEÇİCİ: gdb içinde; çöken simülatörün belleğindeki, diziyi değişken sırayla okuyan gölgelendirici kaynaklarını yazar
import gdb, re
pid = gdb.selected_inferior().pid
bul = set()
for l in open(f'/proc/{pid}/maps'):
    p = l.split(); a, b = (int(x, 16) for x in p[0].split('-'))
    if 'rw' not in p[1] or b - a > 1 << 31 or b - a < 1 << 16 or (len(p) > 5 and p[5].startswith('/')): continue
    for o in range(a, b, 1 << 26):
        try: m = bytes(gdb.selected_inferior().read_memory(o, min((1 << 26) + 65536, b - o)))
        except Exception: continue
        for x in re.finditer(rb'[\t\n\r\x20-\x7e]{120,}', m):
            t = x.group()
            if b'main' in t and re.search(rb'\b[A-Za-z_]\w*\[[A-Za-z_(]', t) and b'uniform' in t: bul.add(t.decode()[-7000:])
open('golgeler.txt', 'w').write('\n\n#################\n'.join(sorted(bul, key=len)))
print('GOLGE', len(bul))
