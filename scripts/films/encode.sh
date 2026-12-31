#!/bin/bash
# Turns the full-quality renders into the small files the site serves.
#   scripts/films/encode.sh <folder of renders> <name> <kilobits a second>
set -e
in=$1 f=$2 rate=$3 out="$(dirname "$0")/../../public/video"; log=$(mktemp -d)
case $f in *-tall) sz=${4:-810:1440};; *) sz=1440:810;; esac
v="scale=$sz:flags=lanczos,hqdn3d=1.5:1.5:3:3,format=yuv420p"
x="-c:v libx264 -preset slower -b:v ${rate}k -maxrate $((rate*2))k -bufsize $((rate*3))k -passlogfile $log/p -threads 4 -an"
ffmpeg -y -loglevel error -i "$in/$f.mp4" -vf "$v" $x -pass 1 -f null -
ffmpeg -y -loglevel error -i "$in/$f.mp4" -vf "$v" $x -pass 2 -movflags +faststart "$out/$f.mp4"
# The still shown while it loads: its own first frame, so nothing jumps.
ffmpeg -y -loglevel error -i "$out/$f.mp4" -frames:v 1 -q:v 7 "$out/$f.jpg"
