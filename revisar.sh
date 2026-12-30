#!/bin/bash
# ./revisar.sh video.mp4 carpeta : hojas de imágenes, volumen, errores, cuadros negros o congelados
V=$1; O=$2; mkdir -p "$O"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V"); H=$(python3 -c "print(round($D/2,2))"); F=$(python3 -c "print(24/($D/2))")
{ ffmpeg -v error -y -ss 0 -t $H -i "$V" -vf "fps=$F,scale=240:-1,tile=8x3" -frames:v 1 "$O/hoja1.jpg" &
  ffmpeg -v error -y -ss $H -t $H -i "$V" -vf "fps=$F,scale=240:-1,tile=8x3" -frames:v 1 "$O/hoja2.jpg" &
  ffmpeg -hide_banner -nostats -i "$V" -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "I:|Peak:|LRA:" | tail -3 > "$O/vol.txt" &
  ffmpeg -v error -i "$V" -f null - 2> "$O/err.txt" &
  ffmpeg -hide_banner -nostats -i "$V" -vf "blackdetect=d=0.1:pix_th=0.05,freezedetect=n=-60dB:d=0.7" -an -f null - 2>&1 | grep -E "black_start|freeze_start" > "$O/negro.txt" & wait; } 2>/dev/null
echo "duración $D s, $(ffprobe -v error -select_streams v -show_entries stream=width,height,avg_frame_rate -of csv=p=0 "$V"), $(du -m "$V" | cut -f1) MB"; cat "$O/vol.txt"; echo "errores de lectura: $(wc -l < "$O/err.txt")"; echo "negros o congelados: $(wc -l < "$O/negro.txt")"; cat "$O/negro.txt"
