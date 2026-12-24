# Асан мен есек

21,6 секундтық вертикаль мульт (1080×1920, 30 к/с), three.js + Remotion. Дайын видео: `asan-men-esek.mp4`.

## Рендер
```bash
npm ci
python3 audio/snd.py   # музыка мен дыбысты қайта жасау (numpy, scipy, ffmpeg); міндетті емес
./render.sh            # 4 ядролы CPU-да шамамен 10 минут
```

## Файлдар
- `src/v/plot.ts`: кадрлар, уақыт, камера
- `src/v/village.ts`: ауыл, қала, кейіпкерлердің қимылы
- `src/v/toon.ts`: кейіпкерлер мен есектің суреті
- `audio/snd.py`: музыка, дыбыстар, микс; `audio/voice.mp3`: диктор даусы (ElevenLabs, «Nur»)

Жаңа серия үшін `plot.ts` пен `village.ts` ішіндегі `act()` функциясын өзгертіңіз.

## Дереккөз
Рендер қозғалтқышы [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) жобасынан алынып, өзгертілді (MIT, `LICENSE-claude-animated-shorts`).
