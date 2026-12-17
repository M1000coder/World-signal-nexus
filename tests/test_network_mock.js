const W=require('../core.js');let n=0;function ok(c,m){n++;if(!c)throw new Error(m)}
// Mocked network payloads: no real network, no demo substitution.
const cases=[
 ['usgs',{features:[{id:'q1',properties:{mag:5.4,place:'Testville',time:1700000000000,url:'https://example.test/q'},geometry:{coordinates:[2.35,48.85]}}]},1],
 ['nws',{features:[]},0], // valid live-empty
 ['bvg-transport',{departures:[{line:{name:'U5'},direction:'Hönow',when:'2026-01-01T10:00:00Z',delay:120,platform:'1',stop:{name:'Alexanderplatz',location:{latitude:52.52,longitude:13.41}}}]},1],
 ['kev',{vulnerabilities:[{cveID:'CVE-2026-1',vendorProject:'Vendor',product:'Product',vulnerabilityName:'Bug',dateAdded:'2026-01-01'}]},1],
 ['frankfurter',{base:'EUR',date:'2026-01-01',rates:{USD:1.1,GBP:.85}},1],
 ['who-don',{value:[{Title:'Guide only'}]},0]
];
for(const [id,payload,expected] of cases){const rows=W.parseConnector(id,payload,1700000000000);ok(rows.length===expected,'mock parse '+id);ok(rows.every(e=>e.dataKind==='real'&&e.connectorId===id&&e.fetchedAt===1700000000000),'mock metadata '+id)}
ok(W.classifyFetchError({status:429,message:'Please limit requests'}).label.includes('rate limit'),'mock gdelt/openalex 429');
ok(W.classifyFetchError({message:'Failed to fetch'}).label.includes('CORS'),'mock browser CORS block');
ok(W.classifyFetchError({status:503,message:'upstream'}).retryable,'mock http retryable');
ok(W.mcpToolCall('search_events',{live:false},{}).events.length===0,'mock no-live search empty');
ok(W.mcpToolCall('investment_information',{},{events:W.simulate(100)}).information.length===0,'mock demo never investment info');
console.log('network mock tests',n,'OK');
