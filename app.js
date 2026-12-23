
const UNIVERSE = [{"name": "InterGlobe Aviation (IndiGo)", "ticker": "INDIGO", "sector": "Aviation & Travel", "exposure": 1}, {"name": "Indian Hotels Company", "ticker": "INDHOTEL", "sector": "Aviation & Travel", "exposure": 0.9}, {"name": "SpiceJet", "ticker": "SPICEJET", "sector": "Aviation & Travel", "exposure": 0.9}, {"name": "GMR Airports", "ticker": "GMRAIRPORT", "sector": "Aviation & Travel", "exposure": 0.88}, {"name": "DLF", "ticker": "DLF", "sector": "Realty", "exposure": 0.98}, {"name": "IRCTC", "ticker": "IRCTC", "sector": "Aviation & Travel", "exposure": 0.85}, {"name": "Godrej Properties", "ticker": "GODREJPROP", "sector": "Realty", "exposure": 0.95}, {"name": "EaseMyTrip", "ticker": "EASEMYTRIP", "sector": "Aviation & Travel", "exposure": 0.82}, {"name": "Lemon Tree Hotels", "ticker": "LEMONTREE", "sector": "Aviation & Travel", "exposure": 0.82}, {"name": "Chalet Hotels", "ticker": "CHALET", "sector": "Aviation & Travel", "exposure": 0.82}, {"name": "Oberoi Realty", "ticker": "OBEROIRLTY", "sector": "Realty", "exposure": 0.92}, {"name": "Prestige Estates", "ticker": "PRESTIGE", "sector": "Realty", "exposure": 0.92}, {"name": "Macrotech Developers (Lodha)", "ticker": "LODHA", "sector": "Realty", "exposure": 0.92}, {"name": "Infosys", "ticker": "INFY", "sector": "IT & Software", "exposure": 0.98}, {"name": "Brigade Enterprises", "ticker": "BRIGADE", "sector": "Realty", "exposure": 0.88}, {"name": "Sobha", "ticker": "SOBHA", "sector": "Realty", "exposure": 0.88}, {"name": "Tata Consultancy Services", "ticker": "TCS", "sector": "IT & Software", "exposure": 0.95}, {"name": "Phoenix Mills", "ticker": "PHOENIXLTD", "sector": "Realty", "exposure": 0.85}, {"name": "HCL Technologies", "ticker": "HCLTECH", "sector": "IT & Software", "exposure": 0.92}, {"name": "Wipro", "ticker": "WIPRO", "sector": "IT & Software", "exposure": 0.9}, {"name": "Tech Mahindra", "ticker": "TECHM", "sector": "IT & Software", "exposure": 0.88}, {"name": "LTIMindtree", "ticker": "LTIM", "sector": "IT & Software", "exposure": 0.85}, {"name": "Persistent Systems", "ticker": "PERSISTENT", "sector": "IT & Software", "exposure": 0.82}, {"name": "Coforge", "ticker": "COFORGE", "sector": "IT & Software", "exposure": 0.8}, {"name": "Bharti Airtel", "ticker": "BHARTIARTL", "sector": "Telecom & Media", "exposure": 0.98}, {"name": "Vodafone Idea", "ticker": "IDEA", "sector": "Telecom & Media", "exposure": 0.95}, {"name": "Oil & Natural Gas Corp", "ticker": "ONGC", "sector": "Energy & Power", "exposure": 0.98}, {"name": "Bharat Petroleum", "ticker": "BPCL", "sector": "Energy & Power", "exposure": 0.95}, {"name": "Indian Oil Corporation", "ticker": "IOC", "sector": "Energy & Power", "exposure": 0.95}, {"name": "NTPC", "ticker": "NTPC", "sector": "Energy & Power", "exposure": 0.92}, {"name": "Indus Towers", "ticker": "INDUSTOWER", "sector": "Telecom & Media", "exposure": 0.88}, {"name": "Reliance Industries", "ticker": "RELIANCE", "sector": "Energy & Power", "exposure": 0.9}, {"name": "Coal India", "ticker": "COALINDIA", "sector": "Energy & Power", "exposure": 0.9}, {"name": "Bajaj Finance", "ticker": "BAJFINANCE", "sector": "NBFC & Finance", "exposure": 0.98}, {"name": "Power Grid Corporation", "ticker": "POWERGRID", "sector": "Energy & Power", "exposure": 0.88}, {"name": "Zee Entertainment", "ticker": "ZEEL", "sector": "Telecom & Media", "exposure": 0.85}, {"name": "HDFC Bank", "ticker": "HDFCBANK", "sector": "Private Banks", "exposure": 0.95}, {"name": "ICICI Bank", "ticker": "ICICIBANK", "sector": "Private Banks", "exposure": 0.95}, {"name": "Tata Power", "ticker": "TATAPOWER", "sector": "Energy & Power", "exposure": 0.85}, {"name": "Tata Communications", "ticker": "TATACOMM", "sector": "Telecom & Media", "exposure": 0.82}, {"name": "Sun TV Network", "ticker": "SUNTV", "sector": "Telecom & Media", "exposure": 0.82}, {"name": "Axis Bank", "ticker": "AXISBANK", "sector": "Private Banks", "exposure": 0.92}, {"name": "PVR Inox", "ticker": "PVRINOX", "sector": "Telecom & Media", "exposure": 0.8}, {"name": "Bajaj Finserv", "ticker": "BAJAJFINSV", "sector": "NBFC & Finance", "exposure": 0.92}, {"name": "Shriram Finance", "ticker": "SHRIRAMFIN", "sector": "NBFC & Finance", "exposure": 0.92}, {"name": "Kotak Mahindra Bank", "ticker": "KOTAKBANK", "sector": "Private Banks", "exposure": 0.9}, {"name": "Cholamandalam Investment", "ticker": "CHOLAFIN", "sector": "NBFC & Finance", "exposure": 0.9}, {"name": "Sun Pharmaceutical", "ticker": "SUNPHARMA", "sector": "Pharma & Healthcare", "exposure": 0.95}, {"name": "Dr Reddy's Laboratories", "ticker": "DRREDDY", "sector": "Pharma & Healthcare", "exposure": 0.95}, {"name": "Muthoot Finance", "ticker": "MUTHOOTFIN", "sector": "NBFC & Finance", "exposure": 0.88}, {"name": "SBI Cards", "ticker": "SBICARD", "sector": "NBFC & Finance", "exposure": 0.88}, {"name": "Power Finance Corporation", "ticker": "PFC", "sector": "NBFC & Finance", "exposure": 0.88}, {"name": "Nazara Technologies", "ticker": "NAZARA", "sector": "Telecom & Media", "exposure": 0.75}, {"name": "Cipla", "ticker": "CIPLA", "sector": "Pharma & Healthcare", "exposure": 0.92}, {"name": "IndusInd Bank", "ticker": "INDUSINDBK", "sector": "Private Banks", "exposure": 0.85}, {"name": "LIC of India", "ticker": "LICI", "sector": "NBFC & Finance", "exposure": 0.85}, {"name": "Lupin", "ticker": "LUPIN", "sector": "Pharma & Healthcare", "exposure": 0.9}, {"name": "Divi's Laboratories", "ticker": "DIVISLAB", "sector": "Pharma & Healthcare", "exposure": 0.88}, {"name": "Zydus Lifesciences", "ticker": "ZYDUSLIFE", "sector": "Pharma & Healthcare", "exposure": 0.88}, {"name": "IDFC First Bank", "ticker": "IDFCFIRSTB", "sector": "Private Banks", "exposure": 0.8}, {"name": "Bandhan Bank", "ticker": "BANDHANBNK", "sector": "Private Banks", "exposure": 0.78}, {"name": "Federal Bank", "ticker": "FEDERALBNK", "sector": "Private Banks", "exposure": 0.75}, {"name": "Apollo Hospitals", "ticker": "APOLLOHOSP", "sector": "Pharma & Healthcare", "exposure": 0.8}, {"name": "Max Healthcare", "ticker": "MAXHEALTH", "sector": "Pharma & Healthcare", "exposure": 0.78}, {"name": "Maruti Suzuki", "ticker": "MARUTI", "sector": "Auto & Ancillaries", "exposure": 0.98}, {"name": "Eternal (Zomato)", "ticker": "ETERNAL", "sector": "Consumer & Retail", "exposure": 0.88}, {"name": "Asian Paints", "ticker": "ASIANPAINT", "sector": "Consumer & Retail", "exposure": 0.9}, {"name": "Titan Company", "ticker": "TITAN", "sector": "Consumer & Retail", "exposure": 0.95}, {"name": "Trent", "ticker": "TRENT", "sector": "Consumer & Retail", "exposure": 0.92}, {"name": "Avenue Supermarts (DMart)", "ticker": "DMART", "sector": "Consumer & Retail", "exposure": 0.9}, {"name": "Nykaa (FSN E-Commerce)", "ticker": "NYKAA", "sector": "Consumer & Retail", "exposure": 0.85}, {"name": "Swiggy", "ticker": "SWIGGY", "sector": "Consumer & Retail", "exposure": 0.85}, {"name": "Havells India", "ticker": "HAVELLS", "sector": "Consumer & Retail", "exposure": 0.85}, {"name": "State Bank of India", "ticker": "SBIN", "sector": "PSU Banks", "exposure": 1}, {"name": "Hindustan Aeronautics", "ticker": "HAL", "sector": "Defence", "exposure": 1}, {"name": "Tata Steel", "ticker": "TATASTEEL", "sector": "Metals & Mining", "exposure": 0.98}, {"name": "JSW Steel", "ticker": "JSWSTEEL", "sector": "Metals & Mining", "exposure": 0.98}, {"name": "UltraTech Cement", "ticker": "ULTRACEMCO", "sector": "Cement & Infra", "exposure": 0.98}, {"name": "Bharat Electronics", "ticker": "BEL", "sector": "Defence", "exposure": 0.98}, {"name": "Bank of Baroda", "ticker": "BANKBARODA", "sector": "PSU Banks", "exposure": 0.95}, {"name": "Punjab National Bank", "ticker": "PNB", "sector": "PSU Banks", "exposure": 0.95}, {"name": "Mahindra & Mahindra", "ticker": "M&M", "sector": "Auto & Ancillaries", "exposure": 0.95}, {"name": "Hindustan Unilever", "ticker": "HINDUNILVR", "sector": "FMCG", "exposure": 0.95}, {"name": "Hindalco Industries", "ticker": "HINDALCO", "sector": "Metals & Mining", "exposure": 0.95}, {"name": "Vedanta", "ticker": "VEDL", "sector": "Metals & Mining", "exposure": 0.95}, {"name": "Ambuja Cements", "ticker": "AMBUJACEM", "sector": "Cement & Infra", "exposure": 0.95}, {"name": "Shree Cement", "ticker": "SHREECEM", "sector": "Cement & Infra", "exposure": 0.95}, {"name": "Bharat Dynamics", "ticker": "BDL", "sector": "Defence", "exposure": 0.95}, {"name": "Canara Bank", "ticker": "CANBK", "sector": "PSU Banks", "exposure": 0.92}, {"name": "Nestl\u00e9 India", "ticker": "NESTLEIND", "sector": "FMCG", "exposure": 0.92}, {"name": "Steel Authority of India", "ticker": "SAIL", "sector": "Metals & Mining", "exposure": 0.92}, {"name": "ACC", "ticker": "ACC", "sector": "Cement & Infra", "exposure": 0.92}, {"name": "Mazagon Dock Shipbuilders", "ticker": "MAZDOCK", "sector": "Defence", "exposure": 0.92}, {"name": "Garden Reach Shipbuilders", "ticker": "GRSE", "sector": "Defence", "exposure": 0.92}, {"name": "Union Bank of India", "ticker": "UNIONBANK", "sector": "PSU Banks", "exposure": 0.9}, {"name": "Bajaj Auto", "ticker": "BAJAJ-AUTO", "sector": "Auto & Ancillaries", "exposure": 0.9}, {"name": "ITC", "ticker": "ITC", "sector": "FMCG", "exposure": 0.9}, {"name": "Britannia Industries", "ticker": "BRITANNIA", "sector": "FMCG", "exposure": 0.9}, {"name": "NMDC", "ticker": "NMDC", "sector": "Metals & Mining", "exposure": 0.9}, {"name": "Hindustan Zinc", "ticker": "HINDZINC", "sector": "Metals & Mining", "exposure": 0.9}, {"name": "Larsen & Toubro", "ticker": "LT", "sector": "Cement & Infra", "exposure": 0.9}, {"name": "Dalmia Bharat", "ticker": "DALBHARAT", "sector": "Cement & Infra", "exposure": 0.9}, {"name": "Cochin Shipyard", "ticker": "COCHINSHIP", "sector": "Defence", "exposure": 0.9}, {"name": "Bank of India", "ticker": "BANKINDIA", "sector": "PSU Banks", "exposure": 0.88}, {"name": "Hero MotoCorp", "ticker": "HEROMOTOCO", "sector": "Auto & Ancillaries", "exposure": 0.88}, {"name": "TVS Motor", "ticker": "TVSMOTOR", "sector": "Auto & Ancillaries", "exposure": 0.88}, {"name": "National Aluminium", "ticker": "NATIONALUM", "sector": "Metals & Mining", "exposure": 0.88}, {"name": "Data Patterns", "ticker": "DATAPATTNS", "sector": "Defence", "exposure": 0.88}, {"name": "Indian Bank", "ticker": "INDIANB", "sector": "PSU Banks", "exposure": 0.85}, {"name": "Eicher Motors", "ticker": "EICHERMOT", "sector": "Auto & Ancillaries", "exposure": 0.85}, {"name": "Ashok Leyland", "ticker": "ASHOKLEY", "sector": "Auto & Ancillaries", "exposure": 0.85}, {"name": "Dabur India", "ticker": "DABUR", "sector": "FMCG", "exposure": 0.85}, {"name": "Godrej Consumer Products", "ticker": "GODREJCP", "sector": "FMCG", "exposure": 0.85}, {"name": "Marico", "ticker": "MARICO", "sector": "FMCG", "exposure": 0.85}, {"name": "Tata Consumer Products", "ticker": "TATACONSUM", "sector": "FMCG", "exposure": 0.85}, {"name": "Adani Ports", "ticker": "ADANIPORTS", "sector": "Cement & Infra", "exposure": 0.85}, {"name": "Grasim Industries", "ticker": "GRASIM", "sector": "Cement & Infra", "exposure": 0.85}, {"name": "Solar Industries", "ticker": "SOLARINDS", "sector": "Defence", "exposure": 0.85}, {"name": "Central Bank of India", "ticker": "CENTRALBK", "sector": "PSU Banks", "exposure": 0.8}, {"name": "Bharat Forge", "ticker": "BHARATFORG", "sector": "Auto & Ancillaries", "exposure": 0.8}];
const FEEDS = [
 ["CNBC-TV18","https://www.cnbctv18.com/commonfeeds/v1/eng/rss/market.xml"],
 ["CNBC-TV18","https://www.cnbctv18.com/commonfeeds/v1/eng/rss/business.xml"],
 ["Economic Times","https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms"],
 ["Economic Times","https://economictimes.indiatimes.com/rssfeedsdefault.cms"],
 ["Livemint","https://www.livemint.com/rss/markets"],
 ["Livemint","https://www.livemint.com/rss/companies"],
 ["Business Standard","https://www.business-standard.com/rss/markets-106.rss"],
 ["Business Standard","https://www.business-standard.com/rss/companies-101.rss"],
 ["Hindu BusinessLine","https://www.thehindubusinessline.com/markets/feeder/default.rss"],
 ["NDTV Profit","https://feeds.feedburner.com/ndtvprofit-latest"],
 ["Business Today","https://www.businesstoday.in/rssfeeds/?id=corporate"],
 ["The Hindu","https://www.thehindu.com/business/feeder/default.rss"],
 ["Hindustan Times","https://www.hindustantimes.com/feeds/rss/business/rssfeed.xml"],
 ["India Today","https://www.indiatoday.in/rss/1206584"],
 ["Firstpost","https://www.firstpost.com/commonfeeds/v1/mfp/rss/business.xml"],
 ["News18","https://www.news18.com/commonfeeds/v1/eng/rss/business.xml"],
 ["ABP Live","https://www.abplive.com/business/feed"],
 ["Indian Express","https://indianexpress.com/section/business/feed/"],
 ["Times of India","https://timesofindia.indiatimes.com/rssfeeds/1898055.cms"],
 ["Google News","https://news.google.com/rss/search?q=NSE+OR+Sensex+OR+Nifty+India+stocks&hl=en-IN&gl=IN&ceid=IN:en"],
 ["Google News","https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-IN&gl=IN&ceid=IN:en"]
];
const SECTOR_KEYS = {
 "Private Banks":["private bank","hdfc bank","icici","kotak","axis bank","banking stocks","banks"],
 "PSU Banks":["psu bank","sbi","state bank","punjab national","bank of baroda","public sector bank"],
 "NBFC & Finance":["nbfc","bajaj finance","finance stocks","lending","credit growth","loan"],
 "IT & Software":["it stocks","information technology","software","tcs","infosys","wipro","tech stocks","nasdaq"],
 "Pharma & Healthcare":["pharma","drug","hospital","healthcare","fda","sun pharma","cipla"],
 "Auto & Ancillaries":["auto stocks","automobile","car sales","vehicle","maruti","tata motors","ev "],
 "FMCG":["fmcg","consumer staples","hindustan unilever","itc","nestle","rural demand"],
 "Consumer & Retail":["consumer durables","retail","titan","trent","discretionary"],
 "Energy & Power":["oil","crude","energy","power stocks","ongc","reliance","gas price","electricity"],
 "Metals & Mining":["metal","steel","aluminium","copper","mining","tata steel","hindalco"],
 "Cement & Infra":["cement","infrastructure","construction","larsen","highway","capex"],
 "Realty":["realty","real estate","housing","dlf","property sales"],
 "Telecom & Media":["telecom","jio","airtel","vodafone","media stocks","tariff hike"],
 "Aviation & Travel":["airline","aviation","indigo","hotel","travel","tourism","flight"],
 "Defence":["defence","defense","hal ","bel ","military","missile"]
};
const POS=["surge","rally","gain","rise","jump","soar","record high","beat","strong","growth","profit rises","upgrade","bullish","outperform","wins","order win","expansion","boost","positive","buyback","dividend","all-time high","hits high","climb"];
const NEG=["fall","drop","slump","decline","crash","loss","weak","downgrade","bearish","miss","cut","warning","selloff","sell-off","plunge","tumble","concern","risk","inflation rises","rate hike","penalty","probe","fraud","default","hits low","slides"];
const MARKET_KEYS=["nifty","sensex","stock","share","market","nse","bse","rupee","sebi","rbi","inflation","gdp","fii","dii"];
let state={headlines:[],companies:[],sectors:[],mood:0,updated:null,prices:{},status:"Loading…"};
const $=s=>document.querySelector(s);
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function fetchText(url,ms=12000){const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(url,{signal:c.signal,cache:"no-store"});if(!r.ok)throw new Error(r.status);return await r.text()}finally{clearTimeout(t)}}
function parseRSS(xml,source){const doc=new DOMParser().parseFromString(xml,"text/xml");return [...doc.querySelectorAll("item")].map(it=>({title:(it.querySelector("title")?.textContent||"").trim(),url:(it.querySelector("link")?.textContent||"").trim(),source,pub:Date.parse(it.querySelector("pubDate")?.textContent||"")||null})).filter(x=>x.title)}
async function fetchFeed([source,url]){
 try{return parseRSS(await fetchText(url),source)}catch(e){}
 try{const j=JSON.parse(await fetchText("https://api.rss2json.com/v1/api.json?rss_url="+encodeURIComponent(url)));return (j.items||[]).map(it=>({title:it.title,url:it.link,source,pub:Date.parse(it.pubDate)||null}))}catch(e){return[]}
}
function scoreHeadline(h){
 const t=" "+h.title.toLowerCase()+" ";
 let sent=0;POS.forEach(w=>{if(t.includes(w))sent+=1});NEG.forEach(w=>{if(t.includes(w))sent-=1});
 const impacts=[];
 for(const [sector,keys] of Object.entries(SECTOR_KEYS)){if(keys.some(k=>t.includes(k)))impacts.push({sector,score:Math.max(-1,Math.min(1,sent*0.45|| (MARKET_KEYS.some(k=>t.includes(k))?0:0)))})}
 if(!impacts.length&&MARKET_KEYS.some(k=>t.includes(k))){const m=Math.max(-0.6,Math.min(0.6,sent*0.3));Object.keys(SECTOR_KEYS).forEach(sector=>impacts.push({sector,score:m,broad:true}))}
 h.sentiment=sent;h.impacts=impacts;return h;
}
async function fetchPrices(){
 const tickers=UNIVERSE.map(c=>"NSE:"+c.ticker);
 try{
  const r=await fetch("https://scanner.tradingview.com/india/scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({symbols:{tickers},columns:["close","change"]})});
  const j=await r.json();const out={};
  (j.data||[]).forEach(d=>{out[d.s.replace("NSE:","")]={price:d.d[0],change:d.d[1]}});
  return out;
 }catch(e){return{}}
}
async function refresh(){
 state.status="Fetching live headlines & prices…";renderStatus();
 const [feedResults,prices]=await Promise.all([Promise.all(FEEDS.map(fetchFeed)),fetchPrices()]);
 let pool=feedResults.flat();
 const seen=new Set();pool=pool.filter(h=>{const k=h.title.toLowerCase().slice(0,80);if(seen.has(k))return false;seen.add(k);return true});
 pool.sort((a,b)=>(b.pub||0)-(a.pub||0));
 // freshness-first: newest 20 market-relevant, reserving slots for newest overall
 const relevant=pool.filter(h=>{const t=h.title.toLowerCase();return MARKET_KEYS.some(k=>t.includes(k))||Object.values(SECTOR_KEYS).flat().some(k=>t.includes(k))});
 let picked=[];const used=new Set();
 for(const h of [...pool.slice(0,5),...relevant]){if(picked.length>=20)break;const k=h.title.toLowerCase().slice(0,80);if(!used.has(k)){used.add(k);picked.push(scoreHeadline(h))}}
 picked.sort((a,b)=>(b.pub||0)-(a.pub||0));
 const sectorScore={},sectorCount={};
 picked.forEach((h,i)=>{const w=1/(1+i*0.12);h.impacts.forEach(im=>{sectorScore[im.sector]=(sectorScore[im.sector]||0)+im.score*w;sectorCount[im.sector]=(sectorCount[im.sector]||0)+1})});
 Object.keys(sectorScore).forEach(s=>{sectorScore[s]=Math.max(-1,Math.min(1,sectorScore[s]/Math.max(1,Math.sqrt(sectorCount[s]))))});
 const companies=UNIVERSE.map(c=>{
  const named=picked.some(h=>h.title.toLowerCase().includes(c.name.split(" ")[0].toLowerCase())&&c.name.length>4);
  const score=Math.max(-1,Math.min(1,(sectorScore[c.sector]||0)*(c.exposure||0.85)*(named?1.25:1)));
  const p=prices[c.ticker]||{};
  const move=score*2.2; // deliberately shrunk vs v1 (ranges were far too large)
  return {...c,score,impact:Math.round(Math.abs(score)*85),direction:score>0.08?"rise":score<-0.08?"fall":"neutral",price:p.price??null,change:p.change??null,predicted:p.price?p.price*(1+move/100):null,move,named};
 }).sort((a,b)=>b.impact-a.impact);
 state={headlines:picked,companies,sectors:Object.keys(SECTOR_KEYS).map(s=>({sector:s,score:sectorScore[s]||0,count:sectorCount[s]||0})).sort((a,b)=>Math.abs(b.score)-Math.abs(a.score)),mood:companies.reduce((a,c)=>a+c.score,0)/companies.length,updated:new Date(),prices,status:`Live · ${pool.length} headlines pooled from ${feedResults.filter(f=>f.length).length}/${FEEDS.length} feeds · ${Object.keys(prices).length}/120 priced`};
 render();
}
function fmt(n){return n==null?"—":"₹"+Number(n).toLocaleString("en-IN",{maximumFractionDigits:2,minimumFractionDigits:2})}
function ago(ts){if(!ts)return"";const m=Math.max(0,Math.round((Date.now()-ts)/60000));return m<60?m+"m ago":Math.floor(m/60)+"h "+(m%60)+"m ago"}
function renderStatus(){$("#status").textContent=state.status}
function render(){
 renderStatus();
 $("#updated").textContent=state.updated?("Updated "+state.updated.toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})+" IST"):"";
 const r=state.companies.filter(c=>c.direction==="rise").length,f=state.companies.filter(c=>c.direction==="fall").length,n=120-r-f;
 $("#mood").textContent=(state.mood>0.05?"Bullish":state.mood<-0.05?"Bearish":"Neutral")+" "+state.mood.toFixed(3)+` · ${r} rise · ${n} neutral · ${f} fall`;
 $("#sectors").innerHTML=state.sectors.map(s=>`<div class="sector"><span>${esc(s.sector)}</span><b class="${s.score>0.05?"up":s.score<-0.05?"down":""}">${s.score>0?"+":""}${s.score.toFixed(2)}</b><small>${s.count} headlines</small></div>`).join("");
 $("#headlines").innerHTML=state.headlines.map(h=>`<li><a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.title)}</a><small>${esc(h.source)} · ${h.pub?new Date(h.pub).toLocaleString("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit"})+" IST · "+ago(h.pub):""}</small></li>`).join("");
 const q=($("#q").value||"").toLowerCase(),sec=$("#sectorFilter").value;
 const rows=state.companies.filter(c=>(!sec||c.sector===sec)&&(!q||(c.name+" "+c.ticker).toLowerCase().includes(q)));
 $("#tbody").innerHTML=rows.map((c,i)=>`<tr><td>${i+1}</td><td><b>${esc(c.name)}</b><small>${esc(c.ticker)}${c.named?" · named in news":""}</small></td><td>${esc(c.sector)}</td><td><span class="badge ${c.direction}">${c.direction}</span></td><td>${fmt(c.price)}<small class="${c.change>=0?"up":"down"}">${c.change==null?"":(c.change>=0?"+":"")+c.change.toFixed(2)+"%"}</small></td><td class="${c.direction==="rise"?"up":c.direction==="fall"?"down":""}"><b>${fmt(c.predicted)}</b><small>${c.move>=0?"+":""}${c.move.toFixed(2)}% est.</small></td><td><div class="bar"><i style="width:${c.impact}%"></i></div>${c.impact}</td></tr>`).join("");
}
document.addEventListener("DOMContentLoaded",()=>{
 $("#sectorFilter").innerHTML='<option value="">All sectors</option>'+Object.keys(SECTOR_KEYS).map(s=>`<option>${s}</option>`).join("");
 $("#q").addEventListener("input",render);$("#sectorFilter").addEventListener("change",render);
 $("#refresh").addEventListener("click",refresh);
 refresh();setInterval(refresh,5*60*1000);
});
