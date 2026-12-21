"""Reproduce the initial UDI experiment. Requires NumPy."""
import numpy as np
N=64
theta=np.arange(N)*2*np.pi/N
X=np.stack([np.cos(theta),np.sin(theta)],axis=1)
P=np.stack([(np.arange(N)+k)%N for k in [5,-9,32]])
def split(seed):
    a=np.random.default_rng(seed).permutation(np.arange(N)%3)
    return np.array([(i,a[i]) for i in range(N)]),np.array([(i,r) for i in range(N) for r in range(3) if r!=a[i]])
def feat(rows,kind):
    x=X[rows[:,0]]; c=np.eye(3)[rows[:,1]]
    if kind=='relational': return np.einsum('bi,bj->bij',c,x).reshape(len(rows),-1)
    if kind=='additive': return np.c_[x,c,np.ones(len(rows))]
    return x
def target(rows,p): return X[p[rows[:,1],rows[:,0]]]
def accuracy(tr,te,kind,p):
    w=np.linalg.lstsq(feat(tr,kind),target(tr,p),rcond=None)[0]
    return np.mean(np.argmax((feat(te,kind)@w)@X.T,axis=1)==p[te[:,1],te[:,0]])
if __name__=='__main__':
    for kind in ['key','additive','relational']:
        acc=[accuracy(*split(s),kind,P) for s in range(100)]
        print(kind, 'mean',np.mean(acc),'min',min(acc),'max',max(acc))
    rng=np.random.default_rng(42)
    rng.permutation(np.arange(N)%3) # reproduce original RNG consumption
    random_p=np.stack([rng.permutation(N) for _ in range(3)])
    print('negative control',accuracy(*split(42),'relational',random_p))
