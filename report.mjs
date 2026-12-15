export const fields = ['project','network','title','environment','severity','steps','expected','actual','evidence'];
export const required = ['title','steps','expected','actual'];
export const sample = {project:'Demo Swap (fictional)',network:'Sepolia',title:'Swap button stays disabled after token approval',environment:'Chrome 131 on Windows 11, demo wallet',severity:'Medium',steps:'Open the demo swap page.\nConnect a test wallet and enter a swap amount.\nApprove spending, then wait for confirmation.',expected:'The Swap button becomes available after the approval confirms.',actual:'The button stays disabled until the page is reloaded.',evidence:''};
const value = (data,key) => String(data[key] ?? '').trim();
export const complete = data => required.filter(key => value(data,key)).length;
export const slug = title => String(title).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,75).replace(/-$/,'') || 'testnet-bug-report';
export function markdown(data) {
  const val = key => value(data,key) || 'Not provided';
  const steps = value(data,'steps').split(/\r?\n/).map(step=>step.trim()).filter(Boolean).map((step,i)=> (i+1)+'. '+step.replace(/^\d+[.)]\s+|^[-*]\s+/, '')).join('\n') || '1. Not provided';
  return ['# '+(value(data,'title').replace(/\s+/g,' ') || 'Untitled bug report'),'','- **Project:** '+val('project'),'- **Network:** '+val('network'),'- **Environment:** '+val('environment'),'- **Severity:** '+val('severity'),'','## Steps to reproduce','',steps,'','## Expected result','',val('expected'),'','## Actual result','',val('actual'),'','## Evidence','',val('evidence'),''].join('\n');
}