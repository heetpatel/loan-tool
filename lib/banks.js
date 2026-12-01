export const CTRY=[
 {id:'india',n:'India',cur:'INR',loc:'en-IN',amt:[50000,10000000,50000,500000],inc:[10000,500000,5000,50000],
  docs:['PAN card and Aadhaar for KYC','Salary slips or ITR for income proof','Last 3–6 months of bank statements','Address proof'],score:'Lenders in India usually check your CIBIL score (300–900). Around 750+ is seen as strong.'},
 {id:'usa',n:'United States',cur:'USD',loc:'en-US',amt:[1000,1000000,1000,20000],inc:[1000,30000,250,5000],
  docs:['Government photo ID','Social Security Number','Pay stubs, W-2s or tax returns','Bank statements'],score:'US lenders mostly use FICO scores (300–850). Around 670+ is generally considered good.'},
 {id:'uk',n:'United Kingdom',cur:'GBP',loc:'en-GB',amt:[1000,1000000,1000,15000],inc:[1000,25000,250,3000],
  docs:['Passport or driving licence','Proof of address','Recent payslips or SA302 tax calculations','Bank statements'],score:'UK lenders check your file with credit reference agencies such as Experian, Equifax and TransUnion.'},
 {id:'uae',n:'UAE',cur:'AED',loc:'en-AE',amt:[5000,5000000,5000,50000],inc:[3000,100000,1000,15000],
  docs:['Emirates ID and passport with visa','Salary certificate from employer','Bank statements','Trade licence for business loans'],score:'UAE banks check your report and score with the Al Etihad Credit Bureau (AECB).'},
 {id:'canada',n:'Canada',cur:'CAD',loc:'en-CA',amt:[1000,1000000,1000,20000],inc:[1000,30000,250,5000],
  docs:['Government photo ID','Proof of income (pay stubs, T4 or notice of assessment)','Proof of address','Bank statements'],score:'Canadian lenders check reports from Equifax and TransUnion (scores 300–900).'},
 {id:'australia',n:'Australia',cur:'AUD',loc:'en-AU',amt:[1000,1500000,1000,20000],inc:[1000,30000,250,6000],
  docs:['Photo ID (100-point identity check)','Recent payslips or tax returns','Bank statements','Details of existing debts and expenses'],score:'Australian lenders use credit reports from bureaus such as Equifax, Experian and illion.'}
];
export const BK=[
 ['sbi','State Bank of India','india','sbi.co.in','India’s largest public sector bank with a huge branch network.',['Personal','Home','Car','Education','Business']],
 ['hdfc','HDFC Bank','india','hdfcbank.com','One of India’s largest private sector banks.',['Personal','Home','Car','Education','Business']],
 ['icici','ICICI Bank','india','icicibank.com','Large private sector bank known for digital banking.',['Personal','Home','Car','Education','Business']],
 ['axis','Axis Bank','india','axisbank.com','Major private sector bank with retail and business loans.',['Personal','Home','Car','Education','Business']],
 ['kotak','Kotak Mahindra Bank','india','kotak.com','Private sector bank offering a wide range of retail loans.',['Personal','Home','Car','Business']],
 ['bob','Bank of Baroda','india','bankofbaroda.in','Large public sector bank with a global presence.',['Personal','Home','Car','Education','Business']],
 ['chase','Chase','usa','chase.com','Consumer bank of JPMorgan Chase, the largest US bank.',['Home','Car','Business']],
 ['bofa','Bank of America','usa','bankofamerica.com','One of the largest US banks by deposits.',['Home','Car','Business']],
 ['wells','Wells Fargo','usa','wellsfargo.com','Major US bank with nationwide branches.',['Personal','Home','Business']],
 ['citi','Citibank','usa','citi.com','Global bank with US consumer lending.',['Personal','Home']],
 ['usbank','U.S. Bank','usa','usbank.com','Large US regional bank.',['Personal','Home','Car','Business']],
 ['hsbcuk','HSBC UK','uk','hsbc.co.uk','UK arm of the global HSBC group.',['Personal','Home','Business']],
 ['barclays','Barclays','uk','barclays.co.uk','Major British bank with retail and business lending.',['Personal','Home','Business']],
 ['lloyds','Lloyds Bank','uk','lloydsbank.com','One of the UK’s largest retail banks.',['Personal','Home','Car','Business']],
 ['natwest','NatWest','uk','natwest.com','Large UK high-street bank.',['Personal','Home','Business']],
 ['santanderuk','Santander UK','uk','santander.co.uk','UK subsidiary of Spain’s Santander group.',['Personal','Home','Business']],
 ['enbd','Emirates NBD','uae','emiratesnbd.com','One of the largest banking groups in the Middle East.',['Personal','Home','Car','Business']],
 ['fab','First Abu Dhabi Bank','uae','bankfab.com','The UAE’s largest bank by assets.',['Personal','Home','Car','Business']],
 ['adcb','ADCB','uae','adcb.com','Abu Dhabi Commercial Bank, a major UAE lender.',['Personal','Home','Car','Business']],
 ['dib','Dubai Islamic Bank','uae','dib.ae','Large Islamic bank offering Sharia-compliant finance.',['Personal','Home','Car','Business']],
 ['mashreq','Mashreq','uae','mashreq.com','One of the oldest private banks in the UAE.',['Personal','Home','Car','Business']],
 ['rbc','RBC Royal Bank','canada','rbcroyalbank.com','Canada’s largest bank by market value.',['Personal','Home','Car','Business']],
 ['td','TD Bank','canada','td.com','One of Canada’s “Big Five” banks.',['Personal','Home','Car','Business']],
 ['scotia','Scotiabank','canada','scotiabank.com','Major Canadian bank with international reach.',['Personal','Home','Car','Business']],
 ['bmo','BMO','canada','bmo.com','Bank of Montreal, Canada’s oldest bank.',['Personal','Home','Car','Business']],
 ['cibc','CIBC','canada','cibc.com','Canadian Imperial Bank of Commerce, a Big Five bank.',['Personal','Home','Car','Business']],
 ['cba','Commonwealth Bank','australia','commbank.com.au','Australia’s largest bank by customers.',['Personal','Home','Car','Business']],
 ['westpac','Westpac','australia','westpac.com.au','Australia’s oldest bank.',['Personal','Home','Car','Business']],
 ['nab','NAB','australia','nab.com.au','National Australia Bank, one of the “Big Four”.',['Personal','Home','Car','Business']],
 ['anz','ANZ','australia','anz.com.au','Australia and New Zealand Banking Group.',['Personal','Home','Business']]
].map(b=>({id:b[0],n:b[1],c:b[2],w:b[3],d:b[4],t:b[5]}));
export const PURP={Personal:{r:13,y:5,g:'personal-loan'},Home:{r:8.5,y:20,g:'home-loan'},Car:{r:9.5,y:5,g:'personal-loan'},Business:{r:14,y:5,g:'business-loan'},Education:{r:10,y:7,g:'personal-loan'}};
export const ctry=id=>CTRY.find(c=>c.id===id);
export const money=(v,c)=>{try{return new Intl.NumberFormat(c.loc,{style:'currency',currency:c.cur,maximumFractionDigits:0}).format(v)}catch(e){return c.cur+' '+Math.round(v)}};
export const ini=n=>{const w=n.split(/\s+/);if(/^[A-Z.]{2,4}$/.test(w[0]))return w[0].replace(/\./g,'');return w.filter(x=>/^[A-Z]/.test(x)).slice(0,2).map(x=>x[0]).join('')};
export const bankUrl=b=>`/banks/${b.c}/${b.id}`;
