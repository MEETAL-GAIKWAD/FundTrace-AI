// FundTrace AI — Mock Data
// data.js

const ACCOUNTS = [
  { accountId: "ACC-7823", customerName: "Rajesh Kumar Sharma", branch: "Mumbai Main", balance: 4820000, riskScore: 92, linkedAccounts: ["ACC-1142","ACC-3391","ACC-5512"], transactionHistory: [
    {date:"2026-03-14",amount:480000,type:"DEBIT",counterparty:"ACC-1142"},{date:"2026-03-13",amount:950000,type:"CREDIT",counterparty:"ACC-9901"},
    {date:"2026-03-12",amount:320000,type:"DEBIT",counterparty:"SHELL-A"},{date:"2026-03-11",amount:750000,type:"CREDIT",counterparty:"ACC-3391"},
    {date:"2026-03-10",amount:210000,type:"DEBIT",counterparty:"ACC-5512"},{date:"2026-03-09",amount:1100000,type:"CREDIT",counterparty:"ACC-7001"},
    {date:"2026-03-08",amount:430000,type:"DEBIT",counterparty:"ACC-1142"},{date:"2026-03-07",amount:670000,type:"CREDIT",counterparty:"ACC-9901"},
    {date:"2026-03-06",amount:290000,type:"DEBIT",counterparty:"SHELL-B"},{date:"2026-03-05",amount:880000,type:"CREDIT",counterparty:"ACC-3391"}
  ]},
  { accountId: "ACC-1142", customerName: "Priya Investments Pvt Ltd", branch: "Delhi Connaught", balance: 12300000, riskScore: 78, linkedAccounts: ["ACC-7823","SHELL-A","ACC-4421"], transactionHistory: [
    {date:"2026-03-14",amount:480000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-13",amount:480000,type:"DEBIT",counterparty:"SHELL-A"},
    {date:"2026-03-12",amount:320000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-11",amount:300000,type:"DEBIT",counterparty:"ACC-4421"},
    {date:"2026-03-10",amount:150000,type:"CREDIT",counterparty:"ACC-9901"},{date:"2026-03-09",amount:200000,type:"DEBIT",counterparty:"SHELL-A"},
    {date:"2026-03-08",amount:430000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-07",amount:410000,type:"DEBIT",counterparty:"SHELL-B"},
    {date:"2026-03-06",amount:180000,type:"CREDIT",counterparty:"ACC-3391"},{date:"2026-03-05",amount:160000,type:"DEBIT",counterparty:"ACC-4421"}
  ]},
  { accountId: "SHELL-A", customerName: "Aakash Enterprises (Shell)", branch: "Kolkata Park St", balance: 320000, riskScore: 95, linkedAccounts: ["ACC-1142","ACC-9901","FIU-IND"], transactionHistory: [
    {date:"2026-03-14",amount:480000,type:"CREDIT",counterparty:"ACC-1142"},{date:"2026-03-14",amount:475000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-12",amount:320000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-12",amount:318000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-09",amount:200000,type:"CREDIT",counterparty:"ACC-1142"},{date:"2026-03-09",amount:198000,type:"DEBIT",counterparty:"FIU-IND"},
    {date:"2026-03-07",amount:410000,type:"CREDIT",counterparty:"ACC-1142"},{date:"2026-03-07",amount:408000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-05",amount:160000,type:"CREDIT",counterparty:"ACC-4421"},{date:"2026-03-05",amount:158000,type:"DEBIT",counterparty:"ACC-9901"}
  ]},
  { accountId: "SHELL-B", customerName: "Bharat Trade Solutions (Shell)", branch: "Chennai Anna Nagar", balance: 180000, riskScore: 91, linkedAccounts: ["ACC-7823","ACC-1142","ACC-9901"], transactionHistory: [
    {date:"2026-03-14",amount:290000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-14",amount:288000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-11",amount:750000,type:"CREDIT",counterparty:"ACC-3391"},{date:"2026-03-11",amount:748000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-08",amount:670000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-08",amount:668000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-06",amount:290000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-06",amount:288000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-04",amount:120000,type:"CREDIT",counterparty:"ACC-5512"},{date:"2026-03-04",amount:118000,type:"DEBIT",counterparty:"ACC-9901"}
  ]},
  { accountId: "ACC-9901", customerName: "Destination Holdings", branch: "Hyderabad Banjara", balance: 8900000, riskScore: 85, linkedAccounts: ["SHELL-A","SHELL-B","FIU-IND"], transactionHistory: [
    {date:"2026-03-14",amount:475000,type:"CREDIT",counterparty:"SHELL-A"},{date:"2026-03-13",amount:950000,type:"DEBIT",counterparty:"ACC-7823"},
    {date:"2026-03-12",amount:318000,type:"CREDIT",counterparty:"SHELL-A"},{date:"2026-03-11",amount:748000,type:"CREDIT",counterparty:"SHELL-B"},
    {date:"2026-03-10",amount:500000,type:"DEBIT",counterparty:"FIU-IND"},{date:"2026-03-09",amount:198000,type:"CREDIT",counterparty:"SHELL-A"},
    {date:"2026-03-08",amount:668000,type:"CREDIT",counterparty:"SHELL-B"},{date:"2026-03-07",amount:408000,type:"CREDIT",counterparty:"SHELL-A"},
    {date:"2026-03-06",amount:288000,type:"CREDIT",counterparty:"SHELL-B"},{date:"2026-03-05",amount:158000,type:"CREDIT",counterparty:"SHELL-A"}
  ]},
  { accountId: "ACC-3391", customerName: "Sunita Devi", branch: "Lucknow Hazratganj", balance: 95000, riskScore: 62, linkedAccounts: ["ACC-7823","SHELL-B"], transactionHistory: [
    {date:"2026-03-11",amount:750000,type:"DEBIT",counterparty:"ACC-7823"},{date:"2026-03-10",amount:180000,type:"CREDIT",counterparty:"ACC-1142"},
    {date:"2026-03-09",amount:90000,type:"DEBIT",counterparty:"SHELL-B"},{date:"2026-03-08",amount:45000,type:"CREDIT",counterparty:"ACC-7823"},
    {date:"2026-03-07",amount:670000,type:"DEBIT",counterparty:"ACC-7823"},{date:"2026-03-06",amount:120000,type:"CREDIT",counterparty:"ACC-5512"},
    {date:"2026-03-05",amount:880000,type:"DEBIT",counterparty:"ACC-7823"},{date:"2026-03-04",amount:60000,type:"CREDIT",counterparty:"ACC-4421"},
    {date:"2026-03-03",amount:30000,type:"DEBIT",counterparty:"SHELL-B"},{date:"2026-03-02",amount:15000,type:"CREDIT",counterparty:"ACC-7001"}
  ]},
  { accountId: "ACC-5512", customerName: "Mohan Lal Gupta", branch: "Jaipur MI Road", balance: 230000, riskScore: 55, linkedAccounts: ["ACC-7823","ACC-3391"], transactionHistory: [
    {date:"2026-03-10",amount:210000,type:"CREDIT",counterparty:"ACC-7823"},{date:"2026-03-09",amount:200000,type:"DEBIT",counterparty:"ACC-3391"},
    {date:"2026-03-08",amount:120000,type:"CREDIT",counterparty:"ACC-3391"},{date:"2026-03-07",amount:110000,type:"DEBIT",counterparty:"SHELL-B"},
    {date:"2026-03-06",amount:80000,type:"CREDIT",counterparty:"ACC-4421"},{date:"2026-03-05",amount:75000,type:"DEBIT",counterparty:"ACC-7823"},
    {date:"2026-03-04",amount:120000,type:"CREDIT",counterparty:"SHELL-B"},{date:"2026-03-03",amount:115000,type:"DEBIT",counterparty:"ACC-9901"},
    {date:"2026-03-02",amount:50000,type:"CREDIT",counterparty:"ACC-7001"},{date:"2026-03-01",amount:45000,type:"DEBIT",counterparty:"ACC-1142"}
  ]},
  { accountId: "ACC-4421", customerName: "Kavitha Reddy", branch: "Bengaluru Koramangala", balance: 410000, riskScore: 48, linkedAccounts: ["ACC-1142","ACC-5512"], transactionHistory: [
    {date:"2026-03-11",amount:300000,type:"CREDIT",counterparty:"ACC-1142"},{date:"2026-03-10",amount:290000,type:"DEBIT",counterparty:"ACC-5512"},
    {date:"2026-03-09",amount:160000,type:"CREDIT",counterparty:"ACC-1142"},{date:"2026-03-08",amount:155000,type:"DEBIT",counterparty:"ACC-5512"},
    {date:"2026-03-07",amount:80000,type:"CREDIT",counterparty:"ACC-5512"},{date:"2026-03-06",amount:75000,type:"DEBIT",counterparty:"ACC-3391"},
    {date:"2026-03-05",amount:60000,type:"CREDIT",counterparty:"ACC-3391"},{date:"2026-03-04",amount:55000,type:"DEBIT",counterparty:"ACC-1142"},
    {date:"2026-03-03",amount:40000,type:"CREDIT",counterparty:"ACC-7001"},{date:"2026-03-02",amount:35000,type:"DEBIT",counterparty:"ACC-5512"}
  ]},
  { accountId: "ACC-7001", customerName: "Arjun Singh Rawat", branch: "Pune FC Road", balance: 1200000, riskScore: 35, linkedAccounts: ["ACC-7823","ACC-3391"], transactionHistory: [
    {date:"2026-03-09",amount:1100000,type:"DEBIT",counterparty:"ACC-7823"},{date:"2026-03-08",amount:500000,type:"CREDIT",counterparty:"ACC-9901"},
    {date:"2026-03-07",amount:200000,type:"DEBIT",counterparty:"ACC-3391"},{date:"2026-03-06",amount:150000,type:"CREDIT",counterparty:"ACC-5512"},
    {date:"2026-03-05",amount:100000,type:"DEBIT",counterparty:"ACC-4421"},{date:"2026-03-04",amount:80000,type:"CREDIT",counterparty:"ACC-3391"},
    {date:"2026-03-03",amount:60000,type:"DEBIT",counterparty:"ACC-5512"},{date:"2026-03-02",amount:50000,type:"CREDIT",counterparty:"ACC-4421"},
    {date:"2026-03-01",amount:40000,type:"DEBIT",counterparty:"ACC-1142"},{date:"2026-02-28",amount:30000,type:"CREDIT",counterparty:"ACC-7823"}
  ]},
  { accountId: "FIU-IND", customerName: "Financial Intelligence Unit — India", branch: "New Delhi HQ", balance: 0, riskScore: 0, linkedAccounts: ["SHELL-A","ACC-9901"], transactionHistory: [
    {date:"2026-03-10",amount:500000,type:"CREDIT",counterparty:"ACC-9901"},{date:"2026-03-09",amount:198000,type:"CREDIT",counterparty:"SHELL-A"},
    {date:"2026-03-07",amount:408000,type:"CREDIT",counterparty:"SHELL-A"},{date:"2026-03-05",amount:158000,type:"CREDIT",counterparty:"SHELL-A"},
    {date:"2026-03-03",amount:288000,type:"CREDIT",counterparty:"SHELL-B"},{date:"2026-03-01",amount:475000,type:"CREDIT",counterparty:"SHELL-A"},
    {date:"2026-02-28",amount:318000,type:"CREDIT",counterparty:"SHELL-A"},{date:"2026-02-27",amount:748000,type:"CREDIT",counterparty:"SHELL-B"},
    {date:"2026-02-26",amount:668000,type:"CREDIT",counterparty:"SHELL-B"},{date:"2026-02-25",amount:408000,type:"CREDIT",counterparty:"SHELL-A"}
  ]},
  { accountId: "ACC-2201", customerName: "Deepak Narayan Pillai", branch: "Kochi MG Road", balance: 560000, riskScore: 71, linkedAccounts: ["ACC-8812","ACC-6634"], transactionHistory: [
    {date:"2026-03-14",amount:490000,type:"DEBIT",counterparty:"ACC-8812"},{date:"2026-03-13",amount:490000,type:"CREDIT",counterparty:"ACC-6634"},
    {date:"2026-03-12",amount:245000,type:"DEBIT",counterparty:"ACC-8812"},{date:"2026-03-11",amount:245000,type:"CREDIT",counterparty:"ACC-6634"},
    {date:"2026-03-10",amount:122000,type:"DEBIT",counterparty:"ACC-8812"},{date:"2026-03-09",amount:122000,type:"CREDIT",counterparty:"ACC-6634"},
    {date:"2026-03-08",amount:61000,type:"DEBIT",counterparty:"ACC-8812"},{date:"2026-03-07",amount:61000,type:"CREDIT",counterparty:"ACC-6634"},
    {date:"2026-03-06",amount:30000,type:"DEBIT",counterparty:"ACC-8812"},{date:"2026-03-05",amount:30000,type:"CREDIT",counterparty:"ACC-6634"}
  ]},
  { accountId: "ACC-8812", customerName: "Nirmala Constructions", branch: "Ahmedabad CG Road", balance: 3400000, riskScore: 68, linkedAccounts: ["ACC-2201","ACC-6634"], transactionHistory: [
    {date:"2026-03-14",amount:490000,type:"CREDIT",counterparty:"ACC-2201"},{date:"2026-03-13",amount:485000,type:"DEBIT",counterparty:"ACC-6634"},
    {date:"2026-03-12",amount:245000,type:"CREDIT",counterparty:"ACC-2201"},{date:"2026-03-11",amount:240000,type:"DEBIT",counterparty:"ACC-6634"},
    {date:"2026-03-10",amount:122000,type:"CREDIT",counterparty:"ACC-2201"},{date:"2026-03-09",amount:120000,type:"DEBIT",counterparty:"ACC-6634"},
    {date:"2026-03-08",amount:61000,type:"CREDIT",counterparty:"ACC-2201"},{date:"2026-03-07",amount:60000,type:"DEBIT",counterparty:"ACC-6634"},
    {date:"2026-03-06",amount:30000,type:"CREDIT",counterparty:"ACC-2201"},{date:"2026-03-05",amount:29000,type:"DEBIT",counterparty:"ACC-6634"}
  ]},
  { accountId: "ACC-6634", customerName: "Vikram Exports Ltd", branch: "Surat Ring Road", balance: 7800000, riskScore: 74, linkedAccounts: ["ACC-2201","ACC-8812"], transactionHistory: [
    {date:"2026-03-14",amount:485000,type:"CREDIT",counterparty:"ACC-8812"},{date:"2026-03-13",amount:490000,type:"DEBIT",counterparty:"ACC-2201"},
    {date:"2026-03-12",amount:240000,type:"CREDIT",counterparty:"ACC-8812"},{date:"2026-03-11",amount:245000,type:"DEBIT",counterparty:"ACC-2201"},
    {date:"2026-03-10",amount:120000,type:"CREDIT",counterparty:"ACC-8812"},{date:"2026-03-09",amount:122000,type:"DEBIT",counterparty:"ACC-2201"},
    {date:"2026-03-08",amount:60000,type:"CREDIT",counterparty:"ACC-8812"},{date:"2026-03-07",amount:61000,type:"DEBIT",counterparty:"ACC-2201"},
    {date:"2026-03-06",amount:29000,type:"CREDIT",counterparty:"ACC-8812"},{date:"2026-03-05",amount:30000,type:"DEBIT",counterparty:"ACC-2201"}
  ]},
  { accountId: "ACC-3301", customerName: "Harish Chandra Tiwari", branch: "Varanasi Sigra", balance: 45000, riskScore: 82, linkedAccounts: ["ACC-3302","ACC-3303","ACC-3304"], transactionHistory: [
    {date:"2026-03-14",amount:49000,type:"DEBIT",counterparty:"ACC-3302"},{date:"2026-03-14",amount:49000,type:"DEBIT",counterparty:"ACC-3303"},
    {date:"2026-03-14",amount:49000,type:"DEBIT",counterparty:"ACC-3304"},{date:"2026-03-13",amount:49000,type:"DEBIT",counterparty:"ACC-3302"},
    {date:"2026-03-13",amount:49000,type:"DEBIT",counterparty:"ACC-3303"},{date:"2026-03-12",amount:49000,type:"DEBIT",counterparty:"ACC-3304"},
    {date:"2026-03-12",amount:49000,type:"DEBIT",counterparty:"ACC-3302"},{date:"2026-03-11",amount:49000,type:"DEBIT",counterparty:"ACC-3303"},
    {date:"2026-03-11",amount:49000,type:"DEBIT",counterparty:"ACC-3304"},{date:"2026-03-10",amount:49000,type:"DEBIT",counterparty:"ACC-3302"}
  ]},
  { accountId: "ACC-3302", customerName: "Meena Tiwari", branch: "Varanasi Sigra", balance: 38000, riskScore: 79, linkedAccounts: ["ACC-3301"], transactionHistory: [
    {date:"2026-03-14",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-13",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-12",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-11",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-10",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-09",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-08",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-07",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-06",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-05",amount:49000,type:"CREDIT",counterparty:"ACC-3301"}
  ]},
  { accountId: "ACC-3303", customerName: "Ravi Tiwari", branch: "Varanasi Sigra", balance: 42000, riskScore: 79, linkedAccounts: ["ACC-3301"], transactionHistory: [
    {date:"2026-03-14",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-13",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-12",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-11",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-10",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-09",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-08",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-07",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-06",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-05",amount:49000,type:"CREDIT",counterparty:"ACC-3301"}
  ]},
  { accountId: "ACC-3304", customerName: "Sita Tiwari", branch: "Varanasi Sigra", balance: 36000, riskScore: 79, linkedAccounts: ["ACC-3301"], transactionHistory: [
    {date:"2026-03-14",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-13",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-12",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-11",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-10",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-09",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-08",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-07",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},
    {date:"2026-03-06",amount:49000,type:"CREDIT",counterparty:"ACC-3301"},{date:"2026-03-05",amount:49000,type:"CREDIT",counterparty:"ACC-3301"}
  ]},
  { accountId: "ACC-5001", customerName: "Dormant Account — Prakash Nair", branch: "Thiruvananthapuram", balance: 2000, riskScore: 88, linkedAccounts: ["ACC-9901","SHELL-A"], transactionHistory: [
    {date:"2026-03-15",amount:980000,type:"CREDIT",counterparty:"ACC-9901"},{date:"2026-03-15",amount:975000,type:"DEBIT",counterparty:"SHELL-A"},
    {date:"2021-06-10",amount:5000,type:"CREDIT",counterparty:"SALARY"},{date:"2021-05-10",amount:5000,type:"CREDIT",counterparty:"SALARY"},
    {date:"2021-04-10",amount:5000,type:"CREDIT",counterparty:"SALARY"},{date:"2021-03-10",amount:5000,type:"CREDIT",counterparty:"SALARY"},
    {date:"2021-02-10",amount:5000,type:"CREDIT",counterparty:"SALARY"},{date:"2021-01-10",amount:5000,type:"CREDIT",counterparty:"SALARY"},
    {date:"2020-12-10",amount:5000,type:"CREDIT",counterparty:"SALARY"},{date:"2020-11-10",amount:5000,type:"CREDIT",counterparty:"SALARY"}
  ]},
  { accountId: "ACC-6100", customerName: "Anand Kumar Joshi", branch: "Bhopal MP Nagar", balance: 890000, riskScore: 44, linkedAccounts: ["ACC-7001","ACC-4421"], transactionHistory: [
    {date:"2026-03-14",amount:200000,type:"DEBIT",counterparty:"ACC-7001"},{date:"2026-03-13",amount:180000,type:"CREDIT",counterparty:"ACC-4421"},
    {date:"2026-03-12",amount:150000,type:"DEBIT",counterparty:"ACC-7001"},{date:"2026-03-11",amount:130000,type:"CREDIT",counterparty:"ACC-4421"},
    {date:"2026-03-10",amount:100000,type:"DEBIT",counterparty:"ACC-7001"},{date:"2026-03-09",amount:90000,type:"CREDIT",counterparty:"ACC-4421"},
    {date:"2026-03-08",amount:80000,type:"DEBIT",counterparty:"ACC-7001"},{date:"2026-03-07",amount:70000,type:"CREDIT",counterparty:"ACC-4421"},
    {date:"2026-03-06",amount:60000,type:"DEBIT",counterparty:"ACC-7001"},{date:"2026-03-05",amount:50000,type:"CREDIT",counterparty:"ACC-4421"}
  ]},
  { accountId: "ACC-9200", customerName: "Fatima Begum", branch: "Hyderabad Old City", balance: 125000, riskScore: 58, linkedAccounts: ["ACC-3391","ACC-5512"], transactionHistory: [
    {date:"2026-03-14",amount:95000,type:"DEBIT",counterparty:"ACC-3391"},{date:"2026-03-13",amount:90000,type:"CREDIT",counterparty:"ACC-5512"},
    {date:"2026-03-12",amount:85000,type:"DEBIT",counterparty:"ACC-3391"},{date:"2026-03-11",amount:80000,type:"CREDIT",counterparty:"ACC-5512"},
    {date:"2026-03-10",amount:75000,type:"DEBIT",counterparty:"ACC-3391"},{date:"2026-03-09",amount:70000,type:"CREDIT",counterparty:"ACC-5512"},
    {date:"2026-03-08",amount:65000,type:"DEBIT",counterparty:"ACC-3391"},{date:"2026-03-07",amount:60000,type:"CREDIT",counterparty:"ACC-5512"},
    {date:"2026-03-06",amount:55000,type:"DEBIT",counterparty:"ACC-3391"},{date:"2026-03-05",amount:50000,type:"CREDIT",counterparty:"ACC-5512"}
  ]}
];

const FRAUD_ALERTS = [
  { alertId: "ALT-2026-0047", pattern: "Round-Tripping", accounts: ["ACC-7823","ACC-1142","SHELL-A","ACC-9901"], amount: 4800000, timestamp: "2026-03-14 09:42:11", riskLevel: "High", status: "Under Review", branch: "Mumbai Main", description: "Funds cycled through 3 intermediaries returning to origin within 48 hours" },
  { alertId: "ALT-2026-0046", pattern: "Structuring", accounts: ["ACC-3301","ACC-3302","ACC-3303","ACC-3304"], amount: 1470000, timestamp: "2026-03-14 08:15:33", riskLevel: "High", status: "Escalated", branch: "Varanasi Sigra", description: "30 transactions of ₹49,000 each — just below ₹50,000 CTR threshold" },
  { alertId: "ALT-2026-0045", pattern: "Dormant Activation", accounts: ["ACC-5001","ACC-9901","SHELL-A"], amount: 980000, timestamp: "2026-03-15 07:30:00", riskLevel: "High", status: "Under Review", branch: "Thiruvananthapuram", description: "Account dormant since 2021 suddenly received ₹9.8L and transferred within 2 hours" },
  { alertId: "ALT-2026-0044", pattern: "Layering", accounts: ["ACC-2201","ACC-8812","ACC-6634"], amount: 2450000, timestamp: "2026-03-13 14:22:45", riskLevel: "High", status: "Escalated", branch: "Kochi MG Road", description: "Funds layered through 3 accounts with near-identical amounts, halving each cycle" },
  { alertId: "ALT-2026-0043", pattern: "Round-Tripping", accounts: ["ACC-7823","SHELL-B","ACC-9901"], amount: 2900000, timestamp: "2026-03-13 11:05:17", riskLevel: "Medium", status: "Under Review", branch: "Chennai Anna Nagar", description: "Secondary round-trip route detected via SHELL-B entity" },
  { alertId: "ALT-2026-0042", pattern: "Structuring", accounts: ["ACC-9200","ACC-3391","ACC-5512"], amount: 750000, timestamp: "2026-03-12 16:48:02", riskLevel: "Medium", status: "Cleared", branch: "Hyderabad Old City", description: "Multiple sub-threshold transactions across linked accounts over 10 days" },
  { alertId: "ALT-2026-0041", pattern: "Layering", accounts: ["ACC-6100","ACC-7001","ACC-4421"], amount: 1200000, timestamp: "2026-03-12 10:30:55", riskLevel: "Medium", status: "Under Review", branch: "Bhopal MP Nagar", description: "Funds moved through 3 hops with slight deductions at each layer" },
  { alertId: "ALT-2026-0040", pattern: "Shell Company", accounts: ["SHELL-A","SHELL-B","FIU-IND"], amount: 6800000, timestamp: "2026-03-11 09:00:00", riskLevel: "High", status: "Escalated", branch: "Kolkata Park St", description: "Two shell entities funneling aggregated funds toward FIU-flagged destination" },
  { alertId: "ALT-2026-0039", pattern: "Dormant Activation", accounts: ["ACC-5001"], amount: 500000, timestamp: "2026-03-10 13:15:22", riskLevel: "Medium", status: "Cleared", branch: "Thiruvananthapuram", description: "Dormant account received salary-sized credit after 4-year gap" },
  { alertId: "ALT-2026-0038", pattern: "Round-Tripping", accounts: ["ACC-1142","SHELL-A","ACC-9901","ACC-7823"], amount: 3200000, timestamp: "2026-03-10 08:55:44", riskLevel: "High", status: "Escalated", branch: "Delhi Connaught", description: "Full cycle detected: funds returned to ACC-7823 after 4-hop journey" }
];

const STR_REPORTS = [
  { strId: "FIU-STR-2026-0012", reportingEntity: "State Bank of India", branch: "Mumbai Main Branch", accountNumber: "ACC-7823", pattern: "Round-Tripping", periodFrom: "2026-03-05", periodTo: "2026-03-14", amount: 4800000, narrative: "Suspect account ACC-7823 engaged in systematic round-tripping through shell entities SHELL-A and SHELL-B, with funds returning to origin within 48 hours across 10 cycles.", status: "Submitted", filedDate: "2026-03-14" },
  { strId: "FIU-STR-2026-0011", reportingEntity: "Punjab National Bank", branch: "Varanasi Sigra", accountNumber: "ACC-3301", pattern: "Structuring", periodFrom: "2026-03-05", periodTo: "2026-03-14", amount: 1470000, narrative: "Account holder made 30 transactions of exactly ₹49,000 to three family members, systematically avoiding the ₹50,000 CTR reporting threshold.", status: "Submitted", filedDate: "2026-03-14" },
  { strId: "FIU-STR-2026-0010", reportingEntity: "Bank of Baroda", branch: "Kochi MG Road", accountNumber: "ACC-2201", pattern: "Layering", periodFrom: "2026-03-05", periodTo: "2026-03-14", amount: 2450000, narrative: "Funds layered through ACC-8812 and ACC-6634 with amounts halving at each step, consistent with layering to obscure origin.", status: "Under Review", filedDate: "2026-03-13" },
  { strId: "FIU-STR-2026-0009", reportingEntity: "Canara Bank", branch: "Thiruvananthapuram", accountNumber: "ACC-5001", pattern: "Dormant Activation", periodFrom: "2026-03-15", periodTo: "2026-03-15", amount: 980000, narrative: "Account dormant since June 2021 suddenly activated with ₹9.8L credit from flagged account ACC-9901, transferred out within 2 hours.", status: "Submitted", filedDate: "2026-03-15" },
  { strId: "FIU-STR-2026-0008", reportingEntity: "Union Bank of India", branch: "Delhi Connaught", accountNumber: "ACC-1142", pattern: "Round-Tripping", periodFrom: "2026-03-01", periodTo: "2026-03-14", amount: 3200000, narrative: "ACC-1142 identified as key intermediary in round-trip scheme originating from ACC-7823.", status: "Submitted", filedDate: "2026-03-12" },
  { strId: "FIU-STR-2026-0007", reportingEntity: "Bank of India", branch: "Kolkata Park St", accountNumber: "SHELL-A", pattern: "Shell Company", periodFrom: "2026-02-25", periodTo: "2026-03-14", amount: 6800000, narrative: "Shell entity with no legitimate business activity acting as pass-through for large sums toward FIU-flagged destination.", status: "Submitted", filedDate: "2026-03-11" },
  { strId: "FIU-STR-2026-0006", reportingEntity: "Central Bank of India", branch: "Hyderabad Old City", accountNumber: "ACC-9200", pattern: "Structuring", periodFrom: "2026-03-05", periodTo: "2026-03-14", amount: 750000, narrative: "Multiple sub-threshold transactions across linked accounts over 10 days.", status: "Cleared", filedDate: "2026-03-10" },
  { strId: "FIU-STR-2026-0005", reportingEntity: "Indian Overseas Bank", branch: "Chennai Anna Nagar", accountNumber: "SHELL-B", pattern: "Shell Company", periodFrom: "2026-03-01", periodTo: "2026-03-13", amount: 2900000, narrative: "SHELL-B entity used as secondary layering vehicle in round-trip scheme.", status: "Submitted", filedDate: "2026-03-09" }
];

const DASHBOARD_STATS = {
  totalTransactions: 284391,
  activeAlerts: 47,
  strsToday: 12,
  accountsUnderWatch: 218,
  fraudDetectedCr: 71500,
  mlAccuracy: 91.3,
  alertLatencyMs: 1.8
};

const ALERTS_BY_HOUR = [2,1,0,0,1,3,5,8,12,15,18,14,11,9,13,16,19,22,17,14,10,7,5,3];
