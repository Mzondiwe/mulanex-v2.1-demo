export const ious = [
  { id:'1', from:'Chipo', to:'Thabo', amount:500, currency:'ZMW', due:'2025-08-31', status:'pending' },
  { id:'2', from:'Liam', to:'Amina', amount:1200, currency:'ZMW', due:'2025-09-15', status:'confirmed' },
  { id:'3', from:'Mwayi', to:'John', amount:250, currency:'ZMW', due:'2025-08-18', status:'pending' },
];

export const missions = [
  { id:'m1', title:'Pay 3 IOUs on time', xp:25, status:'in-progress' },
  { id:'m2', title:'Invite 5 friends', xp:50, status:'locked' },
  { id:'m3', title:'Complete KYC Passport', xp:100, status:'available' },
];

export const passports = [
  { level:'Bronze', requirements:['Verify phone','Verify email'], perks:['LoanLink access'] },
  { level:'Silver', requirements:['Add income','Add contacts'], perks:['Better rates'] },
  { level:'Gold', requirements:['Bank link','History'], perks:['Instant disbursals'] },
];

export const bnplDeals = [
  { id:'d1', merchant:'AutoHut', item:'Yango Driver Kit', term:'3 x 1,850 ZMW', apr:'24%' },
  { id:'d2', merchant:'ZedPhones', item:'Tecno Camon 30', term:'4 x 2,200 ZMW', apr:'20%' },
  { id:'d3', merchant:'MamaShop', item:'Mini Freezer', term:'6 x 700 ZMW', apr:'28%' },
];

export const merchants = [
  { id:'s1', name:'AutoHut', category:'Transport', location:'Lusaka' },
  { id:'s2', name:'ZedPhones', category:'Electronics', location:'Kitwe' },
  { id:'s3', name:'MamaShop', category:'Appliances', location:'Ndola' },
];

export const rewardsLedger = [
  { id:'r1', date:'2025-08-10', reason:'Mission reward', xp:25 },
  { id:'r2', date:'2025-08-08', reason:'Referral bonus', xp:50 },
  { id:'r3', date:'2025-08-05', reason:'IOU on-time', xp:10 },
];

export const feedItems = [
  { id:'f1', date:'2025-08-11', type:'iou', text:'You sent an IOU to Thabo (500 ZMW, due 2025-08-31).' },
  { id:'f2', date:'2025-08-10', type:'reward', text:'Completed “Pay 3 IOUs on time” (+25 XP).' },
  { id:'f3', date:'2025-08-08', type:'referral', text:'New referral joined: Grace (+50 XP).' },
];

export const referrals = {
  code: 'MULAX-83G7',
  count: 3,
  recent: ['Grace','Tawanda','Lerato']
};

export const notifications = [
  { id:'n1', date:'2025-08-12', text:'Your BNPL pre-approval is ready.', read:false },
  { id:'n2', date:'2025-08-09', text:'New mission unlocked: Invite 5 friends.', read:true },
];
