import sys
half=sys.argv[1]=='1'
for i in range(600):
    t=i/30
    s=i if t<9.4 else i-282+537 if t<11.65 else i-349+289 if t<13.45 else i-403+403
    # 9.4-11.65 <- tree, 11.65-13.45 <- facade, rest <- tree
    if half:s-=s%2
    print(f"file 'fr/{min(s,602 if half else 601):04d}.jpg'")
