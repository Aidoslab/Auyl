# enc.sh START END OUT : frames [START,END) graded + overlaid
python3 -c "
from map import L
open('e_$3.txt','w').write(''.join(f\"file '{x}'\n\" for x in L[$1:$2]))"
F='[0]scale=1080:1920:flags=lanczos,split[a][b];[b]scale=270:480,format=gbrp,curves=all=0/0 0.62/0 1/1,gblur=sigma=7,scale=1080:1920,format=gbrp[g];[a]format=gbrp[a2];[a2][g]blend=all_mode=screen:all_opacity=0.75,eq=contrast=1.07:saturation=1.14,unsharp=5:5:0.4[v];[v][1]overlay=format=auto,format=yuv420p[o]'
ffmpeg -y -loglevel error -f concat -safe 0 -r 30 -i e_$3.txt -framerate 30 -start_number $1 -i ov/%04d.png -filter_complex "$F" -map "[o]" -frames:v $(($2-$1)) -r 30 -c:v libx264 -preset fast -crf 18 -video_track_timescale 15360 $3.mp4; echo $3 done
