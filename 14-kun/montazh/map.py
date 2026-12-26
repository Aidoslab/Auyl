import os
D=[('intro',7),('kino',9),('bank',7.5),('bereke',13),('mega',7.5),('duken',6.5),('salon',6.5),('box',5.5),('katok',6),('ferma',12),('uiler',10),('meshit',6),('list',13),('fin',10.5)]
L=[f'../e14/sh/{s}/{i:04d}.jpg' for s,d in D for i in range(round(d*30))]
if __name__=='__main__':m=[x for x in L if not os.path.exists(x)];print(len(L),'missing',len(m))
