#!/usr/bin/env python3
"""덩이(터키어판) · 새로 추가한 한국어 문장 음성 만들기 (맥에서 실행)

사용법 (저장소 폴더에서):
  export AZURE_KEY='여기에-키'          # 키는 이 컴퓨터에서만 쓰고 어디에도 저장하지 않아요
  export AZURE_REGION='koreacentral'     # Azure 음성 리소스의 지역
  python3 tools/make_audio_add.py

- tools/tts_add.json 의 문장을 선희·지민·인준 목소리로 만들어요 (예전 audio/v1 은 그대로 두고, 추가분만 audio/x1 에).
- 이미 만든 소리는 tools/.tts_cache 에 남겨 두고, 새 문장만 Azure에 요청해요.
- 결과: audio/x1/sunhi/00.bin … (+ .json 색인) — 앱은 audio/v1 에 없으면 audio/x1 에서 찾아요.
- 한 목소리만: python3 tools/make_audio_add.py sunhi
- 필요한 것: 파이썬 3만 있으면 돼요 (추가 설치 없음).
"""
import hashlib, json, os, socket, sys, time, urllib.request, urllib.error
from xml.sax.saxutils import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXTS = os.path.join(ROOT, 'tools', 'tts_add.json')
CACHE = os.path.join(ROOT, 'tools', '.tts_cache_add')
OUT = os.path.join(ROOT, 'audio', 'x1')
VOICES = {'sunhi': 'ko-KR-SunHiNeural', 'jimin': 'ko-KR-JiMinNeural', 'injoon': 'ko-KR-InJoonNeural'}
RATE = '-8%'  # 학습자용으로 살짝 천천히


def bucket(t):
    """앱(app.js AZ.hash)과 똑같은 계산: UTF-16 코드 단위 FNV → 00~ff"""
    x = 2166136261
    b = t.encode('utf-16-le')
    for i in range(0, len(b), 2):
        c = b[i] | (b[i + 1] << 8)
        x = ((x ^ c) * 16777619) & 0xFFFFFFFF
    return '%02x' % ((x ^ (x >> 8) ^ (x >> 16) ^ (x >> 24)) & 255)


def synth(key, region, voice, text):
    ssml = (f"<speak version='1.0' xml:lang='ko-KR'><voice name='{voice}'>"
            f"<prosody rate='{RATE}'>{escape(text)}</prosody></voice></speak>")
    req = urllib.request.Request(
        f'https://{region}.tts.speech.microsoft.com/cognitiveservices/v1',
        data=ssml.encode('utf-8'), method='POST',
        headers={'Ocp-Apim-Subscription-Key': key,
                 'Content-Type': 'application/ssml+xml',
                 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
                 'User-Agent': 'deongi-korece'})
    for attempt in range(8):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and attempt < 7:
                time.sleep(3 + attempt * 4); continue
            raise SystemExit(f'Azure 오류 {e.code}: {e.read()[:200]!r}  (키·지역을 확인해 주세요)')
        except (urllib.error.URLError, socket.timeout, TimeoutError, ConnectionError, OSError) as e:
            # 인터넷이 잠깐 끊기거나 응답이 늦으면 잠시 쉬었다가 다시 시도해요
            if attempt < 7:
                print(f'  (연결 지연, 다시 시도 {attempt + 1}/7)'); time.sleep(3 + attempt * 4); continue
            raise SystemExit('인터넷 연결이 계속 불안정해요. 잠시 뒤 같은 명령을 다시 실행하면 이어서 만들어요.')


def main():
    key = os.environ.get('AZURE_KEY', '').strip()
    region = os.environ.get('AZURE_REGION', '').strip()
    texts = json.load(open(TEXTS, encoding='utf-8'))
    only = [a for a in sys.argv[1:] if a in VOICES]  # 예: python3 tools/make_audio_add.py sunhi  (한 목소리만)
    for vid, vname in VOICES.items():
        if only and vid not in only:
            continue
        cdir = os.path.join(CACHE, vid); os.makedirs(cdir, exist_ok=True)
        todo = [t for t in texts if not os.path.exists(os.path.join(cdir, hashlib.sha1(t.encode()).hexdigest() + '.mp3'))]
        if todo and (not key or not region):
            raise SystemExit('AZURE_KEY 와 AZURE_REGION 을 먼저 설정해 주세요.')
        print(f'[{vid}] 전체 {len(texts)}개 · 새로 만들 것 {len(todo)}개')
        for i, t in enumerate(todo, 1):
            mp3 = synth(key, region, vname, t)
            with open(os.path.join(cdir, hashlib.sha1(t.encode()).hexdigest() + '.mp3'), 'wb') as f:
                f.write(mp3)
            if i % 25 == 0 or i == len(todo):
                print(f'  {i}/{len(todo)}')
            time.sleep(0.05)
        # 묶기: 00~ff 파일마다 mp3를 이어 붙이고, 색인에 {문장: [시작, 길이]}
        odir = os.path.join(OUT, vid); os.makedirs(odir, exist_ok=True)
        for f in os.listdir(odir):
            os.remove(os.path.join(odir, f))
        groups = {}
        for t in texts:
            groups.setdefault(bucket(t), []).append(t)
        for b, ts in groups.items():
            idx, off = {}, 0
            with open(os.path.join(odir, b + '.bin'), 'wb') as out:
                for t in ts:
                    data = open(os.path.join(cdir, hashlib.sha1(t.encode()).hexdigest() + '.mp3'), 'rb').read()
                    out.write(data); idx[t] = [off, len(data)]; off += len(data)
            json.dump(idx, open(os.path.join(odir, b + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        print(f'[{vid}] audio/x1/{vid} 에 {len(groups)}개 파일로 묶었어요')
    print('끝! 이제 git add audio && git commit && git push 하면 앱에서 들려요.')


if __name__ == '__main__':
    main()
