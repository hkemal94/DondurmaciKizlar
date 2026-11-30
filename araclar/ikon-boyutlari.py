# Uygulama ikonunun boyları (Kemal, 30 Kasım 2026: ortak dilde Google Play'e hazır ikonlar; "ikisine de koysun"; DK Lite ile aynı araç).
# Görsele dokunulmaz, yalnız boyutlandırılır. Tek istisna apple-touch-icon: iPhone saydam köşeleri siyah
# boyar, bu yüzden yalnız o boyda saydam köşeler en yakın kenar rengiyle doldurulur (iPhone köşeleri
# zaten kendi yuvarlağıyla keser; görünen resim aynı kalır).
# Kullanım: python3 araclar/ikon-boyutlari.py <1024'lük ikon> <çıktı klasörü>
import sys, os
import numpy as np
from PIL import Image

kaynak, klasor = sys.argv[1], sys.argv[2]
os.makedirs(klasor, exist_ok=True)
im = Image.open(kaynak).convert('RGBA')
assert im.size == (1024, 1024), f'1024×1024 bekleniyordu, {im.size} geldi'

def boy(n):
    return im if n == 1024 else im.resize((n, n), Image.LANCZOS)

for n in (1024, 512, 192, 32, 16):
    boy(n).save(os.path.join(klasor, f'ikon-{n}.png'), optimize=True)

# favicon.ico: 16, 32, 48
im.save(os.path.join(klasor, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])

# apple-touch-icon (180): saydam köşeler en yakın dolu noktanın rengiyle dolar
a = np.array(boy(180)).astype(float)
dolu = a[..., 3] >= 250
rgb = a[..., :3] * dolu[..., None]
H, W = dolu.shape
for _ in range(60):
    if dolu.all():
        break
    pd = np.pad(dolu.astype(float), 1)
    pr = np.pad(rgb, ((1, 1), (1, 1), (0, 0)))
    top = np.zeros_like(rgb)
    say = np.zeros((H, W))
    for dy in (0, 1, 2):
        for dx in (0, 1, 2):
            top += pr[dy:dy + H, dx:dx + W]
            say += pd[dy:dy + H, dx:dx + W]
    yeni = ~dolu & (say > 0)
    rgb[yeni] = top[yeni] / say[yeni][:, None]
    dolu = dolu | yeni
# Yarı saydam kenar noktaları kendi renginin üstüne oturur
alfa = a[..., 3:4] / 255
son = a[..., :3] * alfa + rgb * (1 - alfa)
Image.fromarray(np.clip(son, 0, 255).astype('uint8'), 'RGB').save(os.path.join(klasor, 'apple-touch-icon.png'), optimize=True)
print('ikonlar:', klasor)
