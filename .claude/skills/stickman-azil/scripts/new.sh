#!/bin/bash
# new.sh <жоба папкасы> — үлгіні көшіріп, керек құралдарды тексереді
set -e; P="$1"; [ -n "$P" ] || { echo "new.sh <папка>"; exit 1; }; [ -e "$P" ] && { echo "$P бар, басқа ат таңда"; exit 1; }
mkdir -p "$(dirname "$P")"; cp -r "$(cd "$(dirname "$0")/.." && pwd)/assets/template" "$P"; printf 'out/\n' > "$P/.gitignore"; chmod +x "$P/build.sh"
command -v ffmpeg >/dev/null || echo "ЖОҚ: ffmpeg"
command -v node >/dev/null || echo "ЖОҚ: node"
(cd "$P" && node -e "require('playwright')" 2>/dev/null) || echo "ЖОҚ: playwright → cd $P && npm i playwright && npx playwright install chromium"
${PY:-python3} -c "import numpy" 2>/dev/null || echo "ЖОҚ: numpy → pip install numpy"
echo "Дайын: $P"
