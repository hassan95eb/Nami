"""Extract the three single-play hero GIFs and their static fallback frames.
Usage: python3 scripts/create-hero-gifs.py /path/to/source.mp4 /path/to/ffmpeg
"""
from pathlib import Path
import subprocess
import sys

source = sys.argv[1]
ffmpeg = sys.argv[2] if len(sys.argv) > 2 else 'ffmpeg'
output = Path(__file__).resolve().parents[1] / 'public/images/hero'
output.mkdir(parents=True, exist_ok=True)
for name, start in [('artist-at-work', 5.8), ('hands-in-creation', 29), ('sculpture-details', 49)]:
    base = [ffmpeg, '-hide_banner', '-loglevel', 'error', '-y', '-ss', str(start), '-i', source]
    subprocess.run(base + ['-frames:v', '1', '-vf', 'scale=960:-2', '-q:v', '3', str(output / f'{name}.jpg')], check=True)
    filters = ('fps=12,scale=960:-2:flags=lanczos,split[a][b];'
               '[a]palettegen=max_colors=96:stats_mode=diff[p];'
               '[b][p]paletteuse=dither=bayer:bayer_scale=3')
    subprocess.run(base + ['-t', '3.2', '-filter_complex', filters, '-an', '-loop', '-1', str(output / f'{name}.gif')], check=True)
    print(name, round((output / f'{name}.gif').stat().st_size / 1024), 'KB', flush=True)
