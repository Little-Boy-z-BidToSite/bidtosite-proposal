"""Validate the published file and check the caption clock against every cut."""
import json
from pathlib import Path
from subprocess import check_output, run
import sys

root = Path(__file__).resolve().parent.parent
movie = Path(sys.argv[1]) if len(sys.argv)>1 else root/"BidToSite-Demo-VI-EN.mp4"
srt = root/"BidToSite-Demo-VI-EN.srt"
probe = json.loads(check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(movie)]))
stream, = probe["streams"]
assert (stream["codec_name"],stream["pix_fmt"],stream["width"],stream["height"])==("h264","yuv420p",1920,1080)
assert stream["avg_frame_rate"]=="30/1" and int(stream["nb_frames"])==3000
def seconds(t):
    hh,mm,ss=t.replace(",",".").split(":")
    return 3600*int(hh)+60*int(mm)+float(ss)
cues=srt.read_text(encoding="utf8").strip().split("\n\n")
assert len(cues)==17
last=0
for i,cue in enumerate(cues,1):
    index,t,vi,en=cue.splitlines()
    a,b=map(seconds,t.split(" --> "))
    assert str(i)==index and last==a and b-a>=5 and vi and en and vi!=en
    last=b
assert last==float(probe["format"]["duration"])==100
data=movie.read_bytes()
assert 0<data.index(b"moov")<data.index(b"mdat")
run(["ffmpeg","-v","error","-xerror","-i",str(movie),"-f","null","-"],check=True)
print("OK: 100 s, 3000 frames, 1920 x 1080, H.264, 17 VI/EN cues, fast start, full decode")
