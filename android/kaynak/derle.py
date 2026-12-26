# -*- coding: utf-8 -*-
"""kirklar-meydani.apk derler: javac -> d8 -> aapt2 -> zipalign -> apksigner."""
import glob, os, shutil, subprocess, sys, zipfile

ARAC = r'C:\Users\ASUS-01\AppData\Local\Temp\opencode\android-arac'
JDK = os.path.join(ARAC, 'jdk', 'jdk-17.0.21.1+2')
BT = os.path.join(ARAC, 'bt', 'android-14')
PLAT = os.path.join(ARAC, 'plat', 'android-35', 'android.jar')
KOK = r'C:\Users\ASUS-01\OneDrive\Masaüstü\Oyun\android'
KAYNAK_KAYNAK = os.path.join(KOK, 'kaynak')
CALIS = os.path.join(ARAC, 'derle')
os.makedirs(CALIS, exist_ok=True)

# Android araclari Turkce yollari (Masaüstü) okuyamayabiliyor:
# kaynagi ASCII yollu calisma klasorune kopyala.
KAYNAK = os.path.join(CALIS, 'kaynak')
if os.path.exists(KAYNAK):
    shutil.rmtree(KAYNAK)
shutil.copytree(KAYNAK_KAYNAK, KAYNAK)

env = dict(os.environ)
env['PATH'] = os.path.join(JDK, 'bin') + ';' + BT + ';' + env['PATH']
env['JAVA_HOME'] = JDK

def calistir(komut, etiket):
    print('>>', etiket)
    p = subprocess.run(komut, env=env, capture_output=True,
                       encoding='utf-8', errors='replace')
    if p.returncode != 0:
        print(p.stdout)
        print(p.stderr)
        sys.exit('HATA: ' + etiket)
    if p.stdout.strip():
        print('  ', p.stdout.strip().replace('\n', '\n   '))
    return p

# 1) Java derle
sinif = os.path.join(CALIS, 'siniflar')
os.makedirs(sinif, exist_ok=True)
calistir([os.path.join(JDK, 'bin', 'javac.exe'),
          '-encoding', 'UTF-8', '-source', '8', '-target', '8',
          '-nowarn', '-classpath', PLAT, '-d', sinif,
          os.path.join(KAYNAK, 'src', 'com', 'kirklar', 'meydani', 'MainActivity.java')],
         'javac')

# 2) dex
calistir(['cmd', '/c', os.path.join(BT, 'd8.bat'),
          '--release', '--lib', PLAT, '--output', CALIS,
          os.path.join(sinif, 'com', 'kirklar', 'meydani', 'MainActivity.class')],
         'd8 -> classes.dex')
dex = os.path.join(CALIS, 'classes.dex')
assert os.path.exists(dex), 'classes.dex yok'

# 3) kaynaklari derle (launcher ikonlari)
res_zip = os.path.join(CALIS, 'res.zip')
ikonlar = glob.glob(os.path.join(KAYNAK, 'res', '*', '*.png'))
calistir([os.path.join(BT, 'aapt2.exe'), 'compile'] + ikonlar + ['-o', res_zip],
         'aapt2 compile (ikonlar)')

# 4) APK olustur (manifest + assets + ikonlar)
ham = os.path.join(CALIS, 'ham.apk')
calistir([os.path.join(BT, 'aapt2.exe'), 'link',
          '-o', ham, '-I', PLAT,
          '--manifest', os.path.join(KAYNAK, 'AndroidManifest.xml'),
          '-R', res_zip,
          '-A', os.path.join(KAYNAK, 'assets'),
          '--version-code', '3', '--version-name', '1.2',
          '--min-sdk-version', '21', '--target-sdk-version', '34'],
         'aapt2 link')

# 5) classes.dex ekle
dexli = os.path.join(CALIS, 'dexli.apk')
with zipfile.ZipFile(ham, 'r') as zin, zipfile.ZipFile(dexli, 'w', zipfile.ZIP_DEFLATED) as zout:
    for bilgi in zin.infolist():
        zout.writestr(bilgi, zin.read(bilgi.filename))
    zout.write(dex, 'classes.dex')
print('>> classes.dex eklendi')

# 6) hizala
hizali = os.path.join(CALIS, 'hizali.apk')
calistir([os.path.join(BT, 'zipalign.exe'), '-f', '4', dexli, hizali],
         'zipalign')

# 7) imza anahtari — KALICI: kaynak/icinde saklanir, her derleme ayni anahtari kullanir
ks = os.path.join(KAYNAK_KAYNAK, 'imza.keystore')
if not os.path.exists(ks):
    calistir([os.path.join(JDK, 'bin', 'keytool.exe'), '-genkeypair',
              '-keystore', ks, '-storepass', 'android', '-keypass', 'android',
              '-alias', 'androiddebugkey', '-keyalg', 'RSA', '-keysize', '2048',
              '-validity', '10000',
              '-dname', 'CN=Android Debug,O=Android,C=US'],
             'keytool (kalici imza anahtari)')

son = os.path.join(CALIS, 'kirklar-meydani.apk')
calistir(['cmd', '/c', os.path.join(BT, 'apksigner.bat'), 'sign',
          '--ks', ks, '--ks-pass', 'pass:android', '--key-pass', 'pass:android',
          '--out', son, hizali],
         'apksigner sign')

# 8) dogrula
calistir(['cmd', '/c', os.path.join(BT, 'apksigner.bat'), 'verify', '--verbose', son],
         'apksigner verify')

# 9) teslim klasorune kopyala
hedef = os.path.join(KOK, 'kirklar-meydani.apk')
shutil.copy2(son, hedef)
print('OK ->', hedef, os.path.getsize(hedef), 'bayt')
