import sys,wave,numpy as np
from faster_whisper import WhisperModel
w=wave.open(sys.argv[1]);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
p,q=float(sys.argv[2]),float(sys.argv[3]);s,_=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2).transcribe(a[int(p*16000):int(q*16000)],language='kk',beam_size=1,word_timestamps=True)
for x in s: print(' '.join(f'{p+y.start:.1f}{y.word}' for y in x.words))
