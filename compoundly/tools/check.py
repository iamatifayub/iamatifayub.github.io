# Health check before new Compoundly data goes live.
# Compares the new funds.json with the live one and stops the refresh if fields suddenly go blank (N/A).
import json,sys
new=json.load(open(sys.argv[1]))['funds'];old=json.load(open(sys.argv[2]))['funds']
def miss(F,k):
    g=(lambda x:x.get('score',{}).get('growth')) if k=='score' else (lambda x:x.get(k))
    return sum(1 for x in F if g(x) in (None,'','NA','N/A'))/max(1,len(F))
bad=[]
if len(new)<len(old)*0.9: bad.append(f'fund count fell from {len(old)} to {len(new)}')
for k in ['ter','aum','nav','r1','r3','r5','vol','mdd','score']:
    a,b=miss(old,k),miss(new,k)
    print(f'{k:6} blank before {a:6.1%}  now {b:6.1%}')
    if b>a+0.05: bad.append(f'{k} blank went from {a:.0%} to {b:.0%}')
if miss(new,'ter')>0.10: bad.append('more than 10% of funds have no fee')
if bad:
    print('DATA CHECK FAILED, the live data was NOT changed:');[print(' -',x) for x in bad];sys.exit(1)
print('data check passed')
