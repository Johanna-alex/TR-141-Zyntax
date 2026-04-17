// All India Blackspot Data + State/District info
export const INDIA_BLACKSPOTS = [
  // TAMIL NADU
  { id:'IN-TN-01', lat:13.0827, lon:80.2707, name:'Anna Salai / Mount Road', city:'Chennai', state:'Tamil Nadu', district:'Chennai', risk:91, cause:'junction_design', accidents:42 },
  { id:'IN-TN-02', lat:13.0569, lon:80.2425, name:'Kathipara Junction', city:'Chennai', state:'Tamil Nadu', district:'Chennai', risk:88, cause:'junction_design', accidents:38 },
  { id:'IN-TN-03', lat:11.6643, lon:78.1460, name:'Salem-Chennai NH-44', city:'Salem', state:'Tamil Nadu', district:'Salem', risk:92, cause:'speeding', accidents:44 },
  { id:'IN-TN-04', lat:9.9252, lon:78.1198, name:'Madurai Bypass NH-785', city:'Madurai', state:'Tamil Nadu', district:'Madurai', risk:81, cause:'road_surface', accidents:32 },
  { id:'IN-TN-05', lat:11.0168, lon:76.9558, name:'Avinashi Road, Coimbatore', city:'Coimbatore', state:'Tamil Nadu', district:'Coimbatore', risk:89, cause:'speeding', accidents:40 },
  // MAHARASHTRA
  { id:'IN-MH-01', lat:19.0760, lon:72.8777, name:'Western Express Highway, Bandra', city:'Mumbai', state:'Maharashtra', district:'Mumbai', risk:89, cause:'speeding', accidents:55 },
  { id:'IN-MH-02', lat:18.5204, lon:73.8567, name:'Katraj Ghat, Pune', city:'Pune', state:'Maharashtra', district:'Pune', risk:85, cause:'visibility', accidents:36 },
  { id:'IN-MH-03', lat:19.9975, lon:73.7898, name:'Nashik-Pune Highway', city:'Nashik', state:'Maharashtra', district:'Nashik', risk:82, cause:'speeding', accidents:41 },
  // DELHI
  { id:'IN-DL-01', lat:28.7041, lon:77.1025, name:'NH-44 Delhi-Panipat Stretch', city:'Delhi', state:'Delhi', district:'North Delhi', risk:90, cause:'speeding', accidents:60 },
  { id:'IN-DL-02', lat:28.6139, lon:77.2090, name:'ITO Intersection', city:'Delhi', state:'Delhi', district:'Central Delhi', risk:87, cause:'junction_design', accidents:45 },
  // KARNATAKA
  { id:'IN-KA-01', lat:12.9716, lon:77.5946, name:'Silk Board Junction', city:'Bengaluru', state:'Karnataka', district:'Bengaluru Urban', risk:93, cause:'junction_design', accidents:62 },
  { id:'IN-KA-02', lat:15.3647, lon:75.1240, name:'Hubli-Dharwad Bypass', city:'Hubli', state:'Karnataka', district:'Dharwad', risk:78, cause:'road_surface', accidents:28 },
  // TELANGANA
  { id:'IN-TS-01', lat:17.3850, lon:78.4867, name:'Outer Ring Road, Hyderabad', city:'Hyderabad', state:'Telangana', district:'Hyderabad', risk:84, cause:'speeding', accidents:39 },
  { id:'IN-TS-02', lat:17.4065, lon:78.4772, name:'Punjagutta X-Roads', city:'Hyderabad', state:'Telangana', district:'Hyderabad', risk:79, cause:'junction_design', accidents:31 },
  // RAJASTHAN
  { id:'IN-RJ-01', lat:26.9124, lon:75.7873, name:'Jaipur-Ajmer NH-48', city:'Jaipur', state:'Rajasthan', district:'Jaipur', risk:86, cause:'speeding', accidents:47 },
  // GUJARAT
  { id:'IN-GJ-01', lat:23.0225, lon:72.5714, name:'Sardar Patel Ring Road, Ahmedabad', city:'Ahmedabad', state:'Gujarat', district:'Ahmedabad', risk:83, cause:'speeding', accidents:35 },
  // UTTAR PRADESH
  { id:'IN-UP-01', lat:26.8467, lon:80.9462, name:'Lucknow-Kanpur Expressway', city:'Lucknow', state:'Uttar Pradesh', district:'Lucknow', risk:88, cause:'speeding', accidents:52 },
  { id:'IN-UP-02', lat:25.3176, lon:82.9739, name:'Varanasi Ring Road', city:'Varanasi', state:'Uttar Pradesh', district:'Varanasi', risk:75, cause:'pedestrian', accidents:29 },
  // WEST BENGAL
  { id:'IN-WB-01', lat:22.5726, lon:88.3639, name:'VIP Road, Kolkata', city:'Kolkata', state:'West Bengal', district:'Kolkata', risk:81, cause:'junction_design', accidents:38 },
  // KERALA
  { id:'IN-KL-01', lat:8.5241, lon:76.9366, name:'NH-66 Trivandrum Bypass', city:'Thiruvananthapuram', state:'Kerala', district:'Thiruvananthapuram', risk:77, cause:'visibility', accidents:25 },
  // PUNJAB
  { id:'IN-PB-01', lat:30.7333, lon:76.7794, name:'Chandigarh-Ambala NH-44', city:'Chandigarh', state:'Punjab', district:'SAS Nagar', risk:85, cause:'speeding', accidents:43 },
  // MADHYA PRADESH
  { id:'IN-MP-01', lat:23.2599, lon:77.4126, name:'Bhopal-Indore NH-46', city:'Bhopal', state:'Madhya Pradesh', district:'Bhopal', risk:80, cause:'road_surface', accidents:33 },
  // HIMACHAL PRADESH
  { id:'IN-HP-01', lat:31.1048, lon:77.1734, name:'Shimla-Kalka NH-5', city:'Shimla', state:'Himachal Pradesh', district:'Shimla', risk:79, cause:'visibility', accidents:18 },
  // UTTARAKHAND
  { id:'IN-UK-01', lat:30.0668, lon:79.0193, name:'Rishikesh-Badrinath NH-58', city:'Rishikesh', state:'Uttarakhand', district:'Tehri Garhwal', risk:82, cause:'visibility', accidents:21 },
  // ASSAM
  { id:'IN-AS-01', lat:26.1445, lon:91.7362, name:'NH-27 Guwahati Bypass', city:'Guwahati', state:'Assam', district:'Kamrup', risk:74, cause:'weather', accidents:22 },
];

export const INDIA_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Delhi','Jammu & Kashmir','Ladakh','Puducherry','Chandigarh',
  'Andaman & Nicobar','Lakshadweep','Dadra & Nagar Haveli'
];

export const CAUSE_META = {
  speeding:       { label: 'Speeding',       color: '#ef4444', icon: '⚡' },
  visibility:     { label: 'Low Visibility', color: '#f97316', icon: '🌫️' },
  junction_design:{ label: 'Poor Junction',  color: '#eab308', icon: '🔀' },
  weather:        { label: 'Weather',         color: '#22d3ee', icon: '🌧️' },
  road_surface:   { label: 'Road Surface',    color: '#a855f7', icon: '🛣️' },
  pedestrian:     { label: 'Pedestrian',      color: '#10b981', icon: '🚶' },
  signal_failure: { label: 'Signal Failure',  color: '#ec4899', icon: '🚦' },
};

export const RISK_META = (score) => {
  if (score >= 80) return { label:'CRITICAL', color:'#ef4444', cls:'risk-critical' };
  if (score >= 60) return { label:'HIGH', color:'#f97316', cls:'risk-high' };
  if (score >= 40) return { label:'MODERATE', color:'#eab308', cls:'risk-moderate' };
  return { label:'LOW', color:'#10b981', cls:'risk-low' };
};

export const INTERESTS = ['cycling','travel','reading','hiking','photography','music','food','tech','fitness','gaming'];

export const NEARBY_USERS = [
  { id:'u1', displayName:'Arjun K', username:'arjun_x', avatar:'🧑‍💻', city:'Chennai', state:'Tamil Nadu', interests:['cycling','tech'], distance:'0.8', isGuide:false, rating:4.5 },
  { id:'u2', displayName:'Priya M', username:'priya_t', avatar:'👩‍🦱', city:'Chennai', state:'Tamil Nadu', interests:['travel','reading'], distance:'1.2', isGuide:true, rating:4.9 },
  { id:'u3', displayName:'Ravi S', username:'ravi_biker', avatar:'🧑‍🎤', city:'Bengaluru', state:'Karnataka', interests:['cycling','fitness'], distance:'2.4', isGuide:false, rating:4.3 },
  { id:'u4', displayName:'Ananya R', username:'ananya_reads', avatar:'👩‍🔬', city:'Mumbai', state:'Maharashtra', interests:['reading','photography'], distance:'3.1', isGuide:true, rating:4.7 },
  { id:'u5', displayName:'Dev B', username:'dev_roads', avatar:'👨‍🚀', city:'Hyderabad', state:'Telangana', interests:['travel','gaming'], distance:'4.5', isGuide:false, rating:4.2 },
];