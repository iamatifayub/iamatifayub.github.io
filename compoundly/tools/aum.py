# Fund size: AMFI quarterly average AUM (all plans and options of a scheme added together) -> funds.json "aum" in Rs crore
# Usage: python3 aum.py <funds.json> [previous funds.json]
# Downloads the latest quarter from AMFI. If AMFI cannot be reached, sizes are carried over from the previous file.
import json,re,sys,collections,urllib.request
fj=sys.argv[1];prev=sys.argv[2] if len(sys.argv)>2 else None
API='https://www.amfiindia.com/api/average-aum-schemewise?strType=Categorywise&MF_ID=0'
def get(u):
    r=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'});return json.load(urllib.request.urlopen(r,timeout=120))
DROP=r'\b(direct|regular|plan|growth|option|idcw|payout|reinvestment|re-investment|reinvest|transfer|of|income|distribution|cum|capital|withdrawal|daily|weekly|monthly|quarterly|half|yearly|annual|bonus)\b'
def base(n):
    n=n.lower().replace('&',' and ')
    n=re.sub(r'\bdividend\b(?!\s+yield)','',n)
    n=re.sub(DROP,' ',n)
    return ' '.join(re.findall(r'[a-z0-9]+',n))
F=json.load(open(fj))
try:
    data=label=None
    for y in get(API)['data'][:2]:                       # newest financial year first; fall back one year early in April
        ps=get(API+f"&fyId={y['id']}")['data']['periods']
        if ps:
            j=get(API+f"&fyId={y['id']}&periodId={ps[0]['id']}");data,label=j['data'],j.get('selectedPeriod') or ps[0]['period'];break
    code2grp={};tot=collections.defaultdict(float)
    for g in data:
        for s in g['schemes']:
            v=s['AverageAumForTheMonth'];amt=(v.get('ExcludingFundOfFundsDomesticButIncludingFundOfFundsOverseas') or 0)+(v.get('FundOfFundsDomestic') or 0)
            k=(g['Mfname'],base(s['SchemeNAVName']));code2grp[int(s['AMFI_Code'])]=k;tot[k]+=float(amt or 0)
    hit=0
    for f in F['funds']:
        k=code2grp.get(int(f['code']))
        if k and tot[k]>0: f['aum']=round(tot[k]/100,1);hit+=1
    if hit<len(F['funds'])*0.5: raise Exception('too few matches: %d'%hit)
    F['aumAsOf']=label;print('fund size for',hit,'of',len(F['funds']),'funds,',label)
except Exception as e:
    print('AMFI size download failed, carrying over old sizes:',e)
    if prev:
        try:
            P=json.load(open(prev));old={f['code']:f.get('aum') for f in P['funds']}
            for f in F['funds']:
                if old.get(f['code']) is not None: f['aum']=old[f['code']]
            if P.get('aumAsOf'): F['aumAsOf']=P['aumAsOf']
        except Exception as e2: print('no previous sizes:',e2)
# US dollar rate (European Central Bank reference rate via Frankfurter) to show sizes in $ billion
try:
    fx=get('https://api.frankfurter.dev/v1/latest?from=USD&to=INR');F['usdInr']=float(fx['rates']['INR']);F['fxDate']=fx['date']
except Exception as e:
    print('rate download failed, keeping old rate:',e)
    try:
        P=json.load(open(prev));F['usdInr']=P['usdInr'];F['fxDate']=P['fxDate']
    except Exception: pass
json.dump(F,open(fj,'w'),separators=(',',':'))
