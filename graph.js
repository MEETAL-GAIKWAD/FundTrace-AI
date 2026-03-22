// FundTrace AI — Graph Rendering Logic

const GRAPH_NODES = [
  { id: 1, label: 'ACC-7823\n(Suspect)', group: 'suspect', title: 'ACC-7823', accountId: 'ACC-7823', size: 36 },
  { id: 2, label: 'ACC-1142\nIntermediary', group: 'intermediate', title: 'ACC-1142', accountId: 'ACC-1142', size: 24 },
  { id: 3, label: 'ACC-3391\nIntermediary', group: 'intermediate', title: 'ACC-3391', accountId: 'ACC-3391', size: 22 },
  { id: 4, label: 'ACC-5512\nIntermediary', group: 'intermediate', title: 'ACC-5512', accountId: 'ACC-5512', size: 20 },
  { id: 5, label: 'ACC-7001\nIntermediary', group: 'intermediate', title: 'ACC-7001', accountId: 'ACC-7001', size: 20 },
  { id: 6, label: 'SHELL-A\nShell Co.', group: 'shell', title: 'SHELL-A', accountId: 'SHELL-A', size: 26 },
  { id: 7, label: 'SHELL-B\nShell Co.', group: 'shell', title: 'SHELL-B', accountId: 'SHELL-B', size: 24 },
  { id: 8, label: 'ACC-9901\nDestination', group: 'destination', title: 'ACC-9901', accountId: 'ACC-9901', size: 20 },
  { id: 9, label: 'ACC-4421\nDestination', group: 'destination', title: 'ACC-4421', accountId: 'ACC-4421', size: 16 },
  { id: 10, label: 'ACC-6100\nDestination', group: 'destination', title: 'ACC-6100', accountId: 'ACC-6100', size: 16 },
  { id: 11, label: 'FIU-IND\nRegulator', group: 'fiu', title: 'FIU-IND', accountId: 'FIU-IND', size: 22 }
];

const GRAPH_EDGES = [
  { from: 1, to: 2, label: '₹4.8L | 14 Mar', arrows: 'to', width: 3 },
  { from: 1, to: 3, label: '₹7.5L | 11 Mar', arrows: 'to', width: 2 },
  { from: 1, to: 4, label: '₹2.1L | 10 Mar', arrows: 'to', width: 2 },
  { from: 1, to: 5, label: '₹11L | 09 Mar', arrows: 'to', width: 3 },
  { from: 2, to: 6, label: '₹4.8L | 14 Mar', arrows: 'to', width: 3 },
  { from: 2, to: 9, label: '₹3.0L | 11 Mar', arrows: 'to', width: 2 },
  { from: 3, to: 7, label: '₹7.5L | 11 Mar', arrows: 'to', width: 2 },
  { from: 4, to: 7, label: '₹2.1L | 10 Mar', arrows: 'to', width: 1 },
  { from: 5, to: 10, label: '₹2.0L | 09 Mar', arrows: 'to', width: 1 },
  { from: 6, to: 8, label: '₹4.75L | 14 Mar', arrows: 'to', width: 3 },
  { from: 7, to: 8, label: '₹9.5L | 11 Mar', arrows: 'to', width: 3 },
  { from: 8, to: 11, label: '₹5.0L | 10 Mar', arrows: 'to', width: 2 },
  { from: 8, to: 1, label: '₹9.5L | 13 Mar', arrows: 'to', width: 3, color: { color: '#FF3B3B', highlight: '#FF3B3B' }, dashes: true },
  { from: 6, to: 11, label: '₹1.98L | 09 Mar', arrows: 'to', width: 1 }
];

function getNodeColor(group) {
  switch (group) {
    case 'suspect': return { background: '#FF3B3B', border: '#FF0000', highlight: { background: '#FF6B6B', border: '#FF0000' } };
    case 'intermediate': return { background: '#FF6B35', border: '#FF8C00', highlight: { background: '#FFA040', border: '#FF8C00' } };
    case 'shell': return { background: '#FFD700', border: '#FFA500', highlight: { background: '#FFE040', border: '#FFA500' } };
    case 'destination': return { background: '#8FA8C8', border: '#6080A0', highlight: { background: '#A0C0E0', border: '#6080A0' } };
    case 'fiu': return { background: '#0D6EFD', border: '#00D4FF', highlight: { background: '#2080FF', border: '#00D4FF' } };
    default: return { background: '#8FA8C8', border: '#6080A0' };
  }
}

function getNodeShape(group) {
  if (group === 'shell') return 'diamond';
  if (group === 'fiu') return 'square';
  return 'dot';
}

let network = null;
let selectedNodeId = null;

function initGraph() {
  const container = document.getElementById('graph-canvas');
  if (!container || typeof vis === 'undefined') return;

  const nodes = new vis.DataSet(GRAPH_NODES.map(n => ({
    ...n,
    color: getNodeColor(n.group),
    shape: getNodeShape(n.group),
    font: { color: '#E8F0FE', size: 11, face: 'Inter', bold: { color: '#E8F0FE', size: 11 } },
    borderWidth: n.group === 'suspect' ? 3 : 2,
    shadow: { enabled: true, color: getNodeColor(n.group).background + '80', size: 12, x: 0, y: 0 }
  })));

  const edges = new vis.DataSet(GRAPH_EDGES.map(e => ({
    ...e,
    color: e.color || { color: 'rgba(0,212,255,0.5)', highlight: '#00D4FF', hover: '#00D4FF' },
    font: { color: '#8FA8C8', size: 10, face: 'Inter', align: 'middle', background: 'rgba(10,22,40,0.85)', strokeWidth: 0 },
    smooth: { type: 'curvedCW', roundness: 0.2 },
    selectionWidth: 3
  })));

  const options = {
    physics: {
      enabled: true,
      stabilization: { iterations: 150 },
      barnesHut: { gravitationalConstant: -8000, centralGravity: 0.3, springLength: 160, springConstant: 0.04, damping: 0.09 }
    },
    interaction: { hover: true, tooltipDelay: 200, zoomView: true, dragView: true },
    nodes: { borderWidthSelected: 3 },
    edges: { selectionWidth: 3 }
  };

  network = new vis.Network(container, { nodes, edges }, options);

  network.on('click', (params) => {
    if (params.nodes.length > 0) {
      selectedNodeId = params.nodes[0];
      const node = GRAPH_NODES.find(n => n.id === selectedNodeId);
      if (node) showNodePanel(node.accountId);
    } else {
      hideNodePanel();
    }
  });

  // Pulse animation for suspect node via DOM
  network.on('afterDrawing', (ctx) => {
    const pos = network.getPositions([1]);
    if (!pos[1]) return;
    const domPos = network.canvasToDOM(pos[1]);
    const pulse = document.getElementById('suspect-pulse');
    if (pulse) {
      pulse.style.left = (domPos.x - 40) + 'px';
      pulse.style.top = (domPos.y - 40) + 'px';
    }
  });
}

function showNodePanel(accountId) {
  const account = ACCOUNTS.find(a => a.accountId === accountId);
  if (!account) return;

  const panel = document.getElementById('node-panel');
  panel.classList.add('open');

  document.getElementById('panel-account-id').textContent = account.accountId;
  document.getElementById('panel-customer').textContent = account.customerName;
  document.getElementById('panel-branch').textContent = account.branch;
  document.getElementById('panel-balance').textContent = formatINR(account.balance);
  document.getElementById('panel-risk').textContent = account.riskScore;

  const riskColor = account.riskScore >= 80 ? '#FF3B3B' : account.riskScore >= 60 ? '#FF6B35' : '#00C896';
  document.getElementById('panel-risk').style.color = riskColor;

  // Risk gauge
  const gauge = document.getElementById('risk-gauge-fill');
  const pct = account.riskScore / 100;
  const deg = pct * 180;
  gauge.style.transform = `rotate(${deg}deg)`;
  gauge.style.borderColor = riskColor;

  // Linked accounts
  document.getElementById('panel-linked').innerHTML = account.linkedAccounts
    .map(id => `<span class="badge badge-review" style="cursor:pointer;margin:2px;" onclick="showNodePanel('${id}')">${id}</span>`)
    .join('');

  // Transaction history
  const tbody = document.getElementById('panel-txn-tbody');
  tbody.innerHTML = account.transactionHistory.slice(0, 5).map(t => `
    <tr>
      <td style="font-size:11px;color:var(--muted)">${t.date}</td>
      <td style="font-size:11px;font-weight:600;color:${t.type==='CREDIT'?'var(--green)':'var(--orange)'}">${t.type}</td>
      <td style="font-size:11px;font-weight:600">${formatINR(t.amount)}</td>
      <td style="font-size:11px;color:var(--cyan)">${t.counterparty}</td>
    </tr>
  `).join('');
}

function hideNodePanel() {
  document.getElementById('node-panel').classList.remove('open');
}

function formatINR(amount) {
  if (amount >= 10000000) return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
  if (amount >= 100000) return '₹' + (amount / 100000).toFixed(2) + ' L';
  if (amount >= 1000) return '₹' + (amount / 1000).toFixed(1) + 'K';
  return '₹' + amount.toLocaleString('en-IN');
}
