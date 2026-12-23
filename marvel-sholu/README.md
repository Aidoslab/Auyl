# Marvel фильмдеріне 1 минуттық шолу

1080×1920, 24 fps, 60 с. Барлық 3D нысан кодпен жасалған (three.js), дизайны өзіндік: кейіпкерлер, логотиптер мен фильм кадрлары қолданылмаған.

    node render.mjs still 0.5 1 3.2 21 58        # тексеру кадрлары → stills/
    node render.mjs seq 0 1440 2 frames          # толық рендер
    python3 timing.py && python3 mix.py          # субтитр уақыты, дыбыс
    ffmpeg -framerate 24 -i frames/%05d.jpg -i audio/mix.wav -c:v libx264 -crf 21 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart marvel-sholu.mp4

## Деректер
- 39 фильм, жалпы табыс ≈ $36 млрд: https://thewaltdisneycompany.com/news/avengers-doomsday-marvel-numbers/
- «Кек алушылар: Финал» ≈ $2,9 млрд, тарихтағы №1: https://www.thewrap.com/creative-content/movies/avengers-endgame-avatar-box-office/
- 2026 жылғы желтоқсан премьерасы: https://thewaltdisneycompany.com/news/avengers-doomsday-record-box-office-opening/

Карта: Natural Earth (public domain). Қаріп: Oswald (OFL). Дауыс, музыка, эффект: ElevenLabs.

## Постерлер (қосымша)
`posters/` қалтасы мен `marvel-sholu-posters.mp4` Git-ке қосылмайды: репозиторий ашық, ал постерлер Marvel/Disney меншігі.
`python3 -I posters.py <жүктелген суреттер қалтасы>` постерлерді кесіп, `posters/NN.jpg` етіп сақтайды. Қалта жоқ болса, сахналар бұрынғы сызылған кадрлармен шығады.
