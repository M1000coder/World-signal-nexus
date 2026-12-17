#!/usr/bin/env node
'use strict';
/* World Signal Nexus local MCP server. Zero dependencies, Node >=18.
   Read-only REAL public data + investment information only. No simulated fallback, no automatic execution, no real orders, no keys stored. */
const W = require('../core.js');
const cache = new Map(); // url -> {at,payload}; respects long-cache providers.
let buffer = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { buffer += chunk; let i; while ((i = buffer.indexOf('\n')) >= 0) { const line = buffer.slice(0, i).trim(); buffer = buffer.slice(i + 1); if (line) handle(line); } });
function send(obj) { process.stdout.write(JSON.stringify(obj) + '\n'); }
function result(id, value) { send({ jsonrpc: '2.0', id, result: value }); }
function fail(id, code, message) { send({ jsonrpc: '2.0', id, error: { code, message } }); }
function ttlFor(c){if(c.id==='celestrak')return 2*60*60*1000;if(c.id==='kev')return 60*60*1000;if(c.id==='aviationweather'||c.id==='adsblol')return 5*60*1000;if(c.id==='gdelt'||c.id==='openalex')return 60*1000;return 30*1000}
function recognizedEmpty(j){if(Array.isArray(j))return j.length===0;if(!j||typeof j!=='object')return true;const keys=['features','results','data','articles','items','events','docs','networks','departures','hits','vulnerabilities','ac'];if(keys.some(k=>Array.isArray(j[k])&&j[k].length===0))return true;if(j.weather&&j.weather.temperature==null)return true;if(j.response&&Array.isArray(j.response.docs)&&j.response.docs.length===0)return true;if(j.message&&Array.isArray(j.message.items)&&j.message.items.length===0)return true;if(j.feed&&Array.isArray(j.feed.entry)&&j.feed.entry.length===0)return true;return Object.keys(j).length===0}
async function fetchJson(url, opts) {
  const started=Date.now(); const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 15000);
  try { const r = await fetch(url, { ...(opts || {}), signal: ctrl.signal, headers: { 'User-Agent': 'world-signal-nexus-mcp/6.0 (educational, read-only)', ...((opts && opts.headers) || {}) } });
    const latencyMs=Date.now()-started; const contentType=r.headers.get('content-type')||'';
    if (!r.ok) { let detail=''; try{detail=(await r.text()).replace(/\s+/g,' ').slice(0,220)}catch{} const err=W.classifyFetchError({status:r.status,message:detail,contentType}); throw Object.assign(new Error(err.label+': '+err.detail),{classified:err,latencyMs}); }
    try { return {json:await r.json(),latencyMs,contentType}; } catch(e){ const err=W.classifyFetchError({message:e.message,contentType}); throw Object.assign(new Error(err.label+': '+err.detail),{classified:err,latencyMs}); }
  } catch(e){ if(e.classified) throw e; const err=W.classifyFetchError({name:e.name,message:e.message}); throw Object.assign(new Error(err.label+': '+err.detail),{classified:err,latencyMs:Date.now()-started}); }
  finally { clearTimeout(t); }
}
async function liveEvents(limit, args) {
  args = args || {};
  let list = W.searchConnectors('', args.category, '').filter(c => c.live || c.serverFetch);
  const wanted = new Set([].concat(args.connector || [], args.connectors || []).filter(Boolean));
  const connectorStatuses=[];
  if (wanted.size) {
    for (const id of wanted) { const c=W.CONNECTORS.find(x=>x.id===id);
      if(!c) connectorStatuses.push({id,state:'blocked',label:'Unknown connector',detail:'No connector with this id.'});
      else if(!c.live&&!c.serverFetch) connectorStatuses.push({id,state:'guide',label:'Guide — key/server required',detail:c.setup,docs:c.docs}); }
    list = list.filter(c => wanted.has(c.id));
  }
  let events = []; const payloads={}; let idx = 0;
  async function worker() {
    while (idx < list.length) {
      const c = list[idx++]; const cached=cache.get(c.url);
      try { let payload,latencyMs=0,fromCache=false;
        if(cached&&Date.now()-cached.at<ttlFor(c)){payload=cached.payload;fromCache=true}
        else{const out=await fetchJson(c.url);payload=out.json;latencyMs=out.latencyMs;cache.set(c.url,{at:Date.now(),payload})}
        payloads[c.id]=payload; const fetchedAt=Date.now(); const rows=W.parseConnector(c,payload,fetchedAt); events.push(...rows);
        if(rows.length) connectorStatuses.push({id:c.id,access:c.access,state:'ok',label:fromCache?'Live OK (cached)':'Live OK',fetchedAt,latencyMs,count:rows.length,newestTs:Math.max(...rows.map(e=>e.ts||0))});
        else if(recognizedEmpty(payload)) connectorStatuses.push({id:c.id,access:c.access,state:'empty',label:'Live empty — valid response, zero events',fetchedAt,latencyMs,count:0});
        else connectorStatuses.push({id:c.id,access:c.access,state:'blocked',label:'Blocked — parser mismatch / empty payload',detail:'JSON parsed but Nexus recognized zero events; no demo data substituted.',fetchedAt,latencyMs,count:0});
      } catch(e){ connectorStatuses.push({id:c.id,access:c.access,state:'blocked',label:e.classified?.label||'Blocked — fetch failed',detail:e.classified?.detail||e.message,fetchedAt:Date.now(),latencyMs:e.latencyMs||null,count:0}); }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  connectorStatuses.sort((a,b)=>a.id.localeCompare(b.id));
  return { events: W.dedupe(events).slice(0, Math.max(limit * 3, limit)), prices:W.pricesFromPayloads(payloads,Date.now()), connectorStatuses, connectorsTried: list.map(c => c.id) };
}
async function satelliteScenes(args) {
  const plan = W.buildSatelliteQueries(args); let scenes = []; const errors = [];
  for (const q of plan.queries) {
    try {
      const j = q.method === 'POST'
        ? await fetchJson(q.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(q.body) })
        : await fetchJson(q.url);
      scenes.push(...W.parseSatellite(q.catalog, j.json));
    } catch (e) { errors.push(q.catalog + ': ' + e.message); }
  }
  scenes.sort((a, b) => b.ts - a.ts);
  return { plan, scenes: scenes.slice(0, Math.min(50, args.limit || 20)), errors, catalogs: W.SATELLITE_CATALOGS, readOnly: true };
}
async function callTool(name, args) {
  args = args || {};
  if (name === 'search_events') {
    if (!args.live) return W.mcpToolCall(name, args, {events:[],connectorStatuses:[]});
    const live = await liveEvents(Math.min(100, args.limit || 20), args);
    return W.mcpToolCall(name, args, {events:live.events,connectorStatuses:live.connectorStatuses});
  }
  if (name === 'investment_information') {
    const live = await liveEvents(100, {});
    return W.mcpToolCall(name, args, {events:live.events,prices:live.prices,connectorStatuses:live.connectorStatuses});
  }
  if (name === 'search_satellite') return satelliteScenes(args);
  return W.mcpToolCall(name, args, {});
}
async function handle(line) {
  let msg; try { msg = JSON.parse(line); } catch { return fail(null, -32700, 'Parse error'); }
  const { id, method, params } = msg;
  try {
    if (method === 'initialize') return result(id, { protocolVersion: params?.protocolVersion || '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'world-signal-nexus', version: '6.0.0' }, instructions: 'Read-only REAL public world signals from 100 connectors (49 browser-live, 51 guide including 4 server-guide), satellite catalogue search, 133-entry tool catalogue, free-key connector guides and consented media/lip-reading guide. No identification or surveillance. No simulated fallback: empty/blocked/guide statuses are reported honestly. Investment information only; never execute automatically, never place real orders or give personalized investment advice. Cite sources and state freshness/latency/cloud/revisit limits.' });
    if (method === 'notifications/initialized' || method === 'notifications/cancelled') return;
    if (method === 'ping') return result(id, {});
    if (method === 'tools/list') return result(id, { tools: W.MCP_TOOLS });
    if (method === 'tools/call') {
      const value = await callTool(params?.name, params?.arguments || {});
      return result(id, { content: [{ type: 'text', text: JSON.stringify(value, null, 2) }], structuredContent: value, isError: false });
    }
    return fail(id, -32601, 'Method not found: ' + method);
  } catch (e) {
    if (method === 'tools/call') return result(id, { content: [{ type: 'text', text: 'Nexus tool error: ' + e.message }], isError: true });
    return fail(id, -32603, e.message);
  }
}
