#!/bin/sh
# Regenerate offline with FFmpeg. Bump the media version before replacing cached files.
set -eu
mkdir -p public/media/v1
for source in public/images/hero/*.gif; do
  base=public/media/v1/$(basename "$source" .gif)
  filters='format=yuv420p,hue=s=0,hqdn3d=3:2:4:3'
  ffmpeg -y -i "$source" -vf "$filters" -c:v libx264 -preset fast -crf 25 -movflags +faststart "$base.mp4" \
    -vf "$filters" -c:v libvpx-vp9 -b:v 0 -crf 34 -speed 4 "$base.webm"
done
