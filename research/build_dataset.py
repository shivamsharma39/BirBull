"""BirBull historical training pipeline.
Prices: Yahoo chart API, 5y daily, indices + sector proxies + sample stocks.
Headlines: GDELT DOC 2.0 archive (global news, from 2017; coverage/quality varies).
Event study: sharp Nifty days (|return|>=1%), headlines from prior calendar day
(no lookahead: features use only headlines published before the move day),
lexicon sentiment features vs move-day return. Walk-forward: calibrate on
earlier years, test on later years. Honest limits in README/research notes.
"""
import urllib.request,urllib.parse,json,time,csv,os,statistics,datetime,math
OUT=os.path.dirname(os.path.abspath(__file__))
SYMS={"NIFTY":"%5ENSEI","BANKNIFTY":"%5ENSEBANK","SENSEX":"%5EBSESN","INFY":"INFY.NS","TCS":"TCS.NS","HDFCBANK":"HDFCBANK.NS","SBIN":"SBIN.NS","RELIANCE":"RELIANCE.NS","INDIGO":"INDIGO.NS","DLF":"DLF.NS","TATASTEEL":"TATASTEEL.NS","SUNPHARMA":"SUNPHARMA.NS","MARUTI":"MARUTI.NS"}
def get(url):
 req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0 BirBullResearch'})
 return urllib.request.urlopen(req,timeout=30).read()
prices={}
for name,sym in SYMS.items():
 d=json.loads(get(f'https://query1.finance.yahoo.com/v8/finance/chart/{sym}?range=5y&interval=1d'))
 r=d['chart']['result'][0]; ts=r['timestamp']; cl=r['indicators']['quote'][0]['close']
 prices[name]={datetime.datetime.utcfromtimestamp(t).strftime('%Y-%m-%d'):c for t,c in zip(ts,cl) if c}
 print(name,len(prices[name]))
with open(f'{OUT}/prices_daily.csv','w',newline='') as f:
 w=csv.writer(f);w.writerow(['date']+list(SYMS))
 for dt in sorted(prices['NIFTY']): w.writerow([dt]+[prices[s].get(dt,'') for s in SYMS])
# returns + sharp days
dates=sorted(prices['NIFTY']); rets={}
for a,b in zip(dates,dates[1:]): rets[b]=(prices['NIFTY'][b]/prices['NIFTY'][a]-1)*100
sharp=[d for d,r in rets.items() if abs(r)>=1.0]
print('sharp days',len(sharp),'of',len(rets))
POS=["surge","rally","gain","rise","jump","soar","record","beat","strong","growth","upgrade","bullish","wins","boost","positive","climb","optimism","recovery"]
NEG=["fall","drop","slump","decline","crash","loss","weak","downgrade","bearish","miss","warning","selloff","plunge","tumble","concern","risk","inflation","rate hike","penalty","probe","fraud","default","slides","war","tariff","recession"]
def sentiment(titles):
 s=0
 for t in titles:
  tl=t.lower(); s+=sum(w in tl for w in POS)-sum(w in tl for w in NEG)
 return s/max(1,len(titles))
cache=f'{OUT}/gdelt_cache.json'; cache_d=json.load(open(cache)) if os.path.exists(cache) else {}
rows=[]
for i,d in enumerate(sharp):
 prev=(datetime.date.fromisoformat(d)-datetime.timedelta(days=1)).strftime('%Y%m%d')
 if prev not in cache_d:
  q=urllib.parse.quote('(Nifty OR Sensex OR "India stocks" OR RBI OR rupee)')
  u=f'https://api.gdeltproject.org/api/v2/doc/doc?query={q}&mode=artlist&maxrecords=50&format=json&startdatetime={prev}000000&enddatetime={prev}235959'
  try:
   arts=json.loads(get(u)).get('articles',[])
   cache_d[prev]=[a.get('title','') for a in arts]
  except Exception as e:
   print('gdelt fail (not cached, retry later)',prev,e); titles=[]; rows.append({'date':d,'nifty_ret':round(rets[d],3),'prev_day':prev,'n_headlines':0,'sentiment':0,'sample':''}); continue
  json.dump(cache_d,open(cache,'w')); time.sleep(1.2)
 titles=cache_d[prev]
 rows.append({'date':d,'nifty_ret':round(rets[d],3),'prev_day':prev,'n_headlines':len(titles),'sentiment':round(sentiment(titles),4),'sample':' | '.join(titles[:3])})
 if i%20==0: print(i,d,len(titles))
with open(f'{OUT}/event_study.csv','w',newline='') as f:
 w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
# analysis: correlation + hit rate by sentiment sign, walk-forward split by year
def corr(xs,ys):
 if len(xs)<3:return None
 mx,my=statistics.mean(xs),statistics.mean(ys)
 den=math.sqrt(sum((x-mx)**2 for x in xs)*sum((y-my)**2 for y in ys))
 return sum((x-mx)*(y-my) for x,y in zip(xs,ys))/den if den else None
def stats(rs,label):
 rs=[r for r in rs if r['n_headlines']>=3 and abs(r['sentiment'])>0.02]
 hits=sum(1 for r in rs if (r['sentiment']>0)==(r['nifty_ret']>0))
 print(label,f"n={len(rs)} hit={hits/len(rs)*100:.1f}% corr={corr([r['sentiment'] for r in rs],[r['nifty_ret'] for r in rs]):.3f}" if rs else label+' n=0')
 return rs
stats(rows,'ALL sharp days, prior-day sentiment')
for y in sorted(set(r['date'][:4] for r in rows)): stats([r for r in rows if r['date'].startswith(y)],y)
stats([r for r in rows if r['date']<'2025'],'TRAIN <2025')
stats([r for r in rows if r['date']>='2025'],'TEST >=2025 (walk-forward)')
# typical move sizes for calibration
allr=[abs(r) for r in rets.values()]
print('Nifty |daily ret| median',round(statistics.median(allr),3),'p90',round(sorted(allr)[int(len(allr)*0.9)],3))
json.dump({'prices_symbols':list(SYMS),'days':len(dates),'sharp_days':len(sharp),'gdelt_days_cached':len(cache_d)},open(f'{OUT}/coverage.json','w'),indent=1)
