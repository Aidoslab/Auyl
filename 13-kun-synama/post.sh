# usage: post.sh fps_in glob out
F='[0]fps=30,scale=1080:1920:flags=lanczos,split[a][b];[b]scale=270:480,format=gbrp,curves=all=0/0 0.62/0 1/1,gblur=sigma=7,scale=1080:1920,format=gbrp[g];[a]format=gbrp[a2];[a2][g]blend=all_mode=screen:all_opacity=0.75,eq=contrast=1.07:saturation=1.14,unsharp=5:5:0.4[v];[v][1]overlay=format=auto,format=yuv420p'
ffmpeg -y -loglevel error -f concat -safe 0 -r $1 -i $2 -framerate 30 -i ov/%04d.png -i mix.wav -filter_complex "$F[o]" -map "[o]" -map 2:a -c:v libx264 -preset fast -crf 17 -c:a aac -b:a 192k -t 20 -movflags +faststart $3
