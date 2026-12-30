#!/bin/bash
# ./build.sh parte nombre.mp4 [trozos] : dibuja con 4 procesos, mezcla el audio y arma el video final
# con una lista de trozos ("7 8") solo vuelve a dibujar esos; con "-" no dibuja nada
set -e; cd "$(dirname "$(readlink -f "$0")")"; n=$1; O=videos/$2; T=trabajo/r$n; K=16; mkdir -p $T videos
F=$(node -e "const E=require('./p$n/story.js');console.log(Math.round(E.dur*30))"); echo "cuadros: $F"
[ "$(node -e "console.log(require('./p$n/story.js').conVoz)")" = true ] || { echo "La voz no corresponde al guion: correr voz2/pipe.py $n"; exit 1; }
python3 audio.py $n
if [ -z "$3" ]; then rm -f $T/*; L=$(seq 0 $((K-1))); elif [ "$3" = "-" ]; then L=""; else L=$3; fi
# trozos cortos repartidos entre 4 procesos: así ninguno se queda esperando
[ -z "$L" ] || echo $L | tr ' ' '\n' | xargs -P 4 -I{} bash -c 'i={}; a=$((i*'$F'/'$K')); b=$(((i+1)*'$F'/'$K')); node rend.js '$n' $a $b '$T'/s$(printf %02d $i).mp4 > '$T'/log$i.txt 2>&1 || { echo FALLO trozo $i; cat '$T'/log$i.txt; exit 255; }'
for i in $(seq -w 0 $((K-1))); do echo "file 's$i.mp4'"; done > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy $T/v.mp4
C=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $T/v.mp4); [ "$C" = "$F" ] || { echo "FALTAN CUADROS: $C de $F"; exit 1; }
# volumen: una sola ganancia para todo el video (así los silencios siguen siendo silencios) y un límite suave en los picos
lufs(){ ffmpeg -hide_banner -nostats -i "$1" -af "$2ebur128" -vn -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}'; }
G=$(python3 -c "print(round(-14-($(lufs p$n/mix.wav '')),2))"); LIM="alimiter=limit=0.78:attack=2:release=80:level=false"
G=$(python3 -c "print(round($G+(-14-($(lufs p$n/mix.wav "volume=${G}dB,$LIM,"))),2))"); echo "ganancia $G dB"
ffmpeg -v error -y -i $T/v.mp4 -i p$n/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 21 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -g 60 -af "volume=${G}dB,$LIM,aresample=48000" -c:a aac -b:a 192k -movflags +faststart -shortest "$O"; ls -la "$O"
