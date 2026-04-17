// safety.js
const router  = require('express').Router();
const protect = require('../middleware/auth');

const SPOTS = [
  { id:'TN01', lat:13.0827, lon:80.2707, name:'Anna Salai / Mount Road', city:'Chennai', state:'Tamil Nadu', district:'Chennai', risk:91, cause:'junction_design', accidents:42, volume:4800 },
  { id:'TN02', lat:13.0569, lon:80.2425, name:'Kathipara Junction, GST Road', city:'Chennai', state:'Tamil Nadu', district:'Chennai', risk:88, cause:'junction_design', accidents:38, volume:5200 },
  { id:'TN03', lat:11.6643, lon:78.1460, name:'Salem-Chennai NH-44', city:'Salem', state:'Tamil Nadu', district:'Salem', risk:92, cause:'speeding', accidents:44, volume:4700 },
  { id:'TN04', lat:9.9252,  lon:78.1198, name:'Madurai Bypass NH-785', city:'Madurai', state:'Tamil Nadu', district:'Madurai', risk:81, cause:'road_surface', accidents:32, volume:2200 },
  { id:'TN05', lat:11.0168, lon:76.9558, name:'Avinashi Road, Coimbatore', city:'Coimbatore', state:'Tamil Nadu', district:'Coimbatore', risk:89, cause:'speeding', accidents:40, volume:4300 },
  { id:'MH01', lat:19.0760, lon:72.8777, name:'Western Express Highway, Bandra', city:'Mumbai', state:'Maharashtra', district:'Mumbai', risk:89, cause:'speeding', accidents:55, volume:6200 },
  { id:'MH02', lat:18.5204, lon:73.8567, name:'Katraj Ghat, Pune', city:'Pune', state:'Maharashtra', district:'Pune', risk:85, cause:'visibility', accidents:36, volume:3100 },
  { id:'MH03', lat:19.9975, lon:73.7898, name:'Nashik-Pune Highway', city:'Nashik', state:'Maharashtra', district:'Nashik', risk:82, cause:'speeding', accidents:41, volume:3800 },
  { id:'DL01', lat:28.7041, lon:77.1025, name:'NH-44 Delhi-Panipat', city:'Delhi', state:'Delhi', district:'North Delhi', risk:90, cause:'speeding', accidents:60, volume:7000 },
  { id:'DL02', lat:28.6139, lon:77.2090, name:'ITO Intersection', city:'Delhi', state:'Delhi', district:'Central Delhi', risk:87, cause:'junction_design', accidents:45, volume:5800 },
  { id:'KA01', lat:12.9716, lon:77.5946, name:'Silk Board Junction', city:'Bengaluru', state:'Karnataka', district:'Bengaluru Urban', risk:93, cause:'junction_design', accidents:62, volume:8000 },
  { id:'KA02', lat:15.3647, lon:75.1240, name:'Hubli-Dharwad Bypass', city:'Hubli', state:'Karnataka', district:'Dharwad', risk:78, cause:'road_surface', accidents:28, volume:2400 },
  { id:'TS01', lat:17.3850, lon:78.4867, name:'Outer Ring Road, Hyderabad', city:'Hyderabad', state:'Telangana', district:'Hyderabad', risk:84, cause:'speeding', accidents:39, volume:5500 },
  { id:'TS02', lat:17.4065, lon:78.4772, name:'Punjagutta X-Roads', city:'Hyderabad', state:'Telangana', district:'Hyderabad', risk:79, cause:'junction_design', accidents:31, volume:4200 },
  { id:'RJ01', lat:26.9124, lon:75.7873, name:'Jaipur-Ajmer NH-48', city:'Jaipur', state:'Rajasthan', district:'Jaipur', risk:86, cause:'speeding', accidents:47, volume:4000 },
  { id:'GJ01', lat:23.0225, lon:72.5714, name:'Sardar Patel Ring Road', city:'Ahmedabad', state:'Gujarat', district:'Ahmedabad', risk:83, cause:'speeding', accidents:35, volume:4800 },
  { id:'UP01', lat:26.8467, lon:80.9462, name:'Lucknow-Kanpur Expressway', city:'Lucknow', state:'Uttar Pradesh', district:'Lucknow', risk:88, cause:'speeding', accidents:52, volume:5200 },
  { id:'UP02', lat:25.3176, lon:82.9739, name:'Varanasi Ring Road', city:'Varanasi', state:'Uttar Pradesh', district:'Varanasi', risk:75, cause:'pedestrian', accidents:29, volume:3200 },
  { id:'WB01', lat:22.5726, lon:88.3639, name:'VIP Road, Kolkata', city:'Kolkata', state:'West Bengal', district:'Kolkata', risk:81, cause:'junction_design', accidents:38, volume:4600 },
  { id:'KL01', lat:8.5241,  lon:76.9366, name:'NH-66 Trivandrum Bypass', city:'Thiruvananthapuram', state:'Kerala', district:'Thiruvananthapuram', risk:77, cause:'visibility', accidents:25, volume:2800 },
  { id:'PB01', lat:30.7333, lon:76.7794, name:'Chandigarh-Ambala NH-44', city:'Chandigarh', state:'Punjab', district:'SAS Nagar', risk:85, cause:'speeding', accidents:43, volume:4300 },
  { id:'MP01', lat:23.2599, lon:77.4126, name:'Bhopal-Indore NH-46', city:'Bhopal', state:'Madhya Pradesh', district:'Bhopal', risk:80, cause:'road_surface', accidents:33, volume:2900 },
  { id:'HP01', lat:31.1048, lon:77.1734, name:'Shimla-Kalka NH-5', city:'Shimla', state:'Himachal Pradesh', district:'Shimla', risk:79, cause:'visibility', accidents:18, volume:1200 },
  { id:'UK01', lat:30.0668, lon:79.0193, name:'Rishikesh-Badrinath NH-58', city:'Rishikesh', state:'Uttarakhand', district:'Tehri Garhwal', risk:82, cause:'visibility', accidents:21, volume:1400 },
  { id:'AS01', lat:26.1445, lon:91.7362, name:'NH-27 Guwahati Bypass', city:'Guwahati', state:'Assam', district:'Kamrup', risk:74, cause:'weather', accidents:22, volume:1900 },
];

const INTERVENTIONS = {
  speeding:       [{ a:'Average Speed Cameras', i:'📷', c:'₹45L', p:'P1' },{ a:'Rumble strips 200m intervals', i:'〰️', c:'₹2.5L', p:'P1' },{ a:'Dynamic LED speed signs', i:'🪧', c:'₹12L', p:'P2' }],
  visibility:     [{ a:'High-mast LED floodlights', i:'💡', c:'₹28L', p:'P1' },{ a:'Retroreflective delineators 25m', i:'🔆', c:'₹1.8L', p:'P1' },{ a:'Convex mirrors at blind curves', i:'🪞', c:'₹0.8L', p:'P2' }],
  junction_design:[{ a:'Grade-separated interchange', i:'🏗️', c:'₹8Cr', p:'P1' },{ a:'Signal phasing optimization', i:'🚦', c:'₹18L', p:'P2' },{ a:'Channelizing islands', i:'🔀', c:'₹45L', p:'P2' }],
  weather:        [{ a:'Storm drain improvements', i:'🌊', c:'₹35L', p:'P1' },{ a:'Anti-skid surface treatment', i:'🛣️', c:'₹15L', p:'P1' }],
  road_surface:   [{ a:'Full depth resurfacing', i:'⛏️', c:'₹1.2Cr', p:'P1' },{ a:'Pothole patching hot-mix', i:'🔧', c:'₹4L', p:'P1' }],
  pedestrian:     [{ a:'Grade-separated foot overbridge', i:'🚶', c:'₹1.8Cr', p:'P1' },{ a:'Raised pedestrian crossing', i:'⚠️', c:'₹8L', p:'P1' }],
};

router.get('/blackspots', (req, res) => {
  let spots = [...SPOTS];
  if (req.query.state) spots = spots.filter(s => s.state === req.query.state);
  if (req.query.minRisk) spots = spots.filter(s => s.risk >= +req.query.minRisk);
  res.json({ count: spots.length, blackspots: spots });
});

router.post('/predict', protect, (req, res) => {
  const { accidents_3yr=0, speed_limit=60, lighting='daylight', surface='asphalt_good', weather='clear', junction='none' } = req.body;
  let s = (Math.min(accidents_3yr,60)/60)*35;
  s += { daylight:2, dusk:8, night_lit:12, night_unlit:18 }[lighting]||5;
  s += { asphalt_good:1, asphalt_worn:8, gravel:12, potholed:18 }[surface]||5;
  s += { clear:1, mist:5, rain:10, fog:15 }[weather]||2;
  s += { none:1, t:8, x:12, roundabout:5, ramp:9 }[junction]||3;
  s += (speed_limit/120)*15;
  const score = Math.min(100,Math.round(s));
  const cls   = score>=80?'CRITICAL':score>=60?'HIGH':score>=40?'MODERATE':'LOW';
  res.json({ risk_score:score, risk_class:cls });
});

module.exports = router;