import verifiedIndiaData from "./verified-india-locations.json";

export type IndiaRegion =
  | "North"
  | "West"
  | "South"
  | "East"
  | "Central"
  | "Northeast";

export type LocationKind = "state" | "city" | "town" | "tehsil";

export interface CityRecord {
  slug: string;
  name: string;
  state: string;
  stateCode: string; // ISO 3166-2:IN for geo.region meta tag
  region: IndiaRegion;
  lat: number;
  lng: number;
  tier: "hub" | "metro" | "tier2" | "tier3";
  kind: LocationKind;
  district?: string;
  isPriority?: boolean;
  markets?: string[];
}

export interface ResolvedCityProfile extends CityRecord {
  nearestHub: {
    name: string;
    city: string;
    phone: string;
    dispatchDays: string;
  };
  climateSpec: {
    headline: string;
    recommendation: string;
  };
  popularMarkets: string[];
  nearbyCities: { slug: string; name: string; state: string; kind: LocationKind }[];
  stateTownsAndTehsils: { slug: string; name: string; kind: LocationKind; district?: string }[];
  googleMapQuery: string;
  quickAnswer: string;
  faqs: { q: string; a: string }[];
}

// Compact tuple: [slug, name, state, stateCode, region, lat, lng, tier, markets?]
type CityTuple = [
  string,
  string,
  string,
  string,
  IndiaRegion,
  number,
  number,
  "hub" | "metro" | "tier2" | "tier3",
  string[]?
];

const RAW_CITIES: CityTuple[] = [
  // === RAJASTHAN (Home State — All Major Districts & Commercial Cities) ===
  ["jodhpur", "Jodhpur", "Rajasthan", "IN-RJ", "West", 26.2389, 73.0243, "hub", ["Sardarpura", "Basni Industrial Area", "Paota", "Shastri Nagar", "Ratanada"]],
  ["pali", "Pali", "Rajasthan", "IN-RJ", "West", 25.7711, 73.3234, "hub", ["New Bus Stand Road", "Surajpole", "Mandia Road Industrial Area", "Sumerpur Road"]],
  ["jaipur", "Jaipur", "Rajasthan", "IN-RJ", "North", 26.9124, 75.7873, "metro", ["MI Road", "Vaishali Nagar", "Malviya Nagar", "Mansarovar", "Johari Bazar"]],
  ["udaipur", "Udaipur", "Rajasthan", "IN-RJ", "West", 24.5854, 73.7125, "tier2", ["Hiran Magri", "Bapu Bazar", "Fatehpura", "Sukhadia Circle"]],
  ["kota", "Kota", "Rajasthan", "IN-RJ", "North", 25.2138, 75.8648, "tier2", ["Talwandi", "Gumanpura", "Vigyan Nagar", "Landmark City"]],
  ["bikaner", "Bikaner", "Rajasthan", "IN-RJ", "West", 28.0229, 73.3119, "tier2", ["Station Road", "Kote Gate", "Rani Bazar", "JNV Colony"]],
  ["ajmer", "Ajmer", "Rajasthan", "IN-RJ", "West", 26.4499, 74.6399, "tier2", ["Vaishali Nagar", "Naya Bazar", "Station Road", "Kishangarh Road"]],
  ["bhilwara", "Bhilwara", "Rajasthan", "IN-RJ", "West", 25.3407, 74.6313, "tier2", ["Azad Nagar", "Shastri Nagar", "RIICO Textile Area"]],
  ["alwar", "Alwar", "Rajasthan", "IN-RJ", "North", 27.553, 76.6346, "tier2", ["Nangli Circle", "Bhiwadi Industrial Belt", "Manu Marg"]],
  ["sikar", "Sikar", "Rajasthan", "IN-RJ", "North", 27.6094, 75.1399, "tier2", ["Piprali Road", "Station Road", "Silver Jubilee Road"]],
  ["jaisalmer", "Jaisalmer", "Rajasthan", "IN-RJ", "West", 26.9157, 70.9083, "tier3", ["Hanuman Circle", "Gandhi Chowk", "Sam Road Hotels"]],
  ["barmer", "Barmer", "Rajasthan", "IN-RJ", "West", 25.7521, 71.3967, "tier3", ["Station Road", "Ahinsa Circle", "Balotra Highway"]],
  ["balotra", "Balotra", "Rajasthan", "IN-RJ", "West", 25.8333, 72.2333, "tier3", ["RIICO Industrial Area", "Nehru Colony", "Khed Road"]],
  ["jalore", "Jalore", "Rajasthan", "IN-RJ", "West", 25.3456, 72.6152, "tier3", ["Hospital Chauraha", "Bhinmal Road", "Ahore Circle"]],
  ["sirohi", "Sirohi", "Rajasthan", "IN-RJ", "West", 24.8826, 72.8589, "tier3", ["Abu Road", "Pindwara Highway", "Sarjawav Gate"]],
  ["nagaur", "Nagaur", "Rajasthan", "IN-RJ", "West", 27.1983, 73.7493, "tier3", ["Delhi Darwaza", "Vijay Vallabh Chowk", "Kuchaman Road"]],
  ["sri-ganganagar", "Sri Ganganagar", "Rajasthan", "IN-RJ", "North", 29.9038, 73.8772, "tier2", ["Gol Bazar", "Sukhadia Nagar", "Meera Chowk"]],
  ["hanumangarh", "Hanumangarh", "Rajasthan", "IN-RJ", "North", 29.5815, 74.3294, "tier3", ["Junction Market", "Town Main Bazar"]],
  ["chittorgarh", "Chittorgarh", "Rajasthan", "IN-RJ", "West", 24.8887, 74.6269, "tier3", ["Collectorate Circle", "Subhash Chowk"]],
  ["bharatpur", "Bharatpur", "Rajasthan", "IN-RJ", "North", 27.2152, 77.503, "tier3", ["Kumher Gate", "Circular Road"]],
  ["jhunjhunu", "Jhunjhunu", "Rajasthan", "IN-RJ", "North", 28.1289, 75.3995, "tier3", ["Gandhi Chowk", "Mandawa Mod"]],
  ["churu", "Churu", "Rajasthan", "IN-RJ", "North", 28.2925, 74.9707, "tier3", ["Station Road", "Subhash Chowk"]],
  ["kishangarh", "Kishangarh", "Rajasthan", "IN-RJ", "West", 26.5867, 74.8542, "tier3", ["Marble Mandi", "Madanganj"]],
  ["beawar", "Beawar", "Rajasthan", "IN-RJ", "West", 26.1011, 74.319, "tier3", ["Chang Gate", "Ajmeri Gate"]],
  ["banswara", "Banswara", "Rajasthan", "IN-RJ", "West", 23.5461, 74.435, "tier3", ["Kushalbagh", "College Road"]],
  ["dungarpur", "Dungarpur", "Rajasthan", "IN-RJ", "West", 23.8431, 73.7147, "tier3", ["Shastri Colony", "Banswara Road"]],
  ["rajsamand", "Rajsamand", "Rajasthan", "IN-RJ", "West", 25.0715, 73.8831, "tier3", ["Kankroli", "Nathdwara Highway"]],
  ["bundi", "Bundi", "Rajasthan", "IN-RJ", "North", 25.4305, 75.6499, "tier3", ["Nainwa Road", "Sadar Bazar"]],
  ["tonk", "Tonk", "Rajasthan", "IN-RJ", "North", 26.162, 75.7895, "tier3", ["Subhash Bazar", "Ghanta Ghar"]],
  ["sawai-madhopur", "Sawai Madhopur", "Rajasthan", "IN-RJ", "North", 26.0226, 76.3443, "tier3", ["Bazaria", "Ranthambore Road"]],
  ["bhiwadi", "Bhiwadi", "Rajasthan", "IN-RJ", "North", 28.2094, 76.8606, "tier2", ["Alwar Bypass", "RIICO Industrial Area"]],
  ["sojat", "Sojat", "Rajasthan", "IN-RJ", "West", 25.9225, 73.6664, "tier3", ["Sojat City Main Bazar", "NH-162 Highway", "Mehndi Mandi"]],
  ["sumerpur", "Sumerpur", "Rajasthan", "IN-RJ", "West", 25.1526, 73.0825, "tier3", ["Krishi Upaj Mandi", "Jawai Bandh Road", "NH-62 Commercial Belt"]],
  ["falna", "Falna", "Rajasthan", "IN-RJ", "West", 25.2367, 73.2414, "tier3", ["Station Road", "Industrial Area Falna", "Khudala Market"]],
  ["mount-abu", "Mount Abu", "Rajasthan", "IN-RJ", "West", 24.5926, 72.7156, "tier3", ["Nakki Lake Market", "Abu Road Highway", "Hotel Zone"]],
  ["abu-road", "Abu Road", "Rajasthan", "IN-RJ", "West", 24.4823, 72.7832, "tier3", ["RIICO Industrial Area", "Station Road", "Sadar Bazar"]],
  ["phalodi", "Phalodi", "Rajasthan", "IN-RJ", "West", 27.131, 72.3683, "tier3", ["Nai Sarak", "Nagaur Road", "Solar Park Highway"]],
  ["bhinmal", "Bhinmal", "Rajasthan", "IN-RJ", "West", 25.0029, 72.2504, "tier3", ["Magh Chowk", "Jalore Road", "Station Road"]],
  ["osian", "Osian", "Rajasthan", "IN-RJ", "West", 26.7271, 72.9125, "tier3", ["Main Market", "Jodhpur-Phalodi Highway"]],
  ["bilara", "Bilara", "Rajasthan", "IN-RJ", "West", 26.1815, 73.7069, "tier3", ["Main Bazar", "Jodhpur-Ajmer Highway"]],
  ["makrana", "Makrana", "Rajasthan", "IN-RJ", "West", 27.0439, 74.7253, "tier3", ["Marble Market", "Station Road", "Borawar Road"]],
  ["dausa", "Dausa", "Rajasthan", "IN-RJ", "North", 26.8918, 76.3363, "tier3", ["Agra Road", "Lalsot Road", "Collectorate Circle"]],
  ["karauli", "Karauli", "Rajasthan", "IN-RJ", "North", 26.4983, 77.027, "tier3", ["Collectorate Road", "Bazar Chowk"]],
  ["dholpur", "Dholpur", "Rajasthan", "IN-RJ", "North", 26.7025, 77.8934, "tier3", ["NH-44 Highway", "Station Road", "Sadar Bazar"]],
  ["baran", "Baran", "Rajasthan", "IN-RJ", "North", 25.1011, 76.5132, "tier3", ["Kota Road", "Station Road", "Pratap Chowk"]],
  ["jhalawar", "Jhalawar", "Rajasthan", "IN-RJ", "North", 24.5973, 76.161, "tier3", ["Jhalrapatan Road", "Mama Bhanja Circle"]],
  ["pratapgarh", "Pratapgarh", "Rajasthan", "IN-RJ", "West", 24.0328, 74.7815, "tier3", ["Surajpole", "Neemuch Road"]],

  // === MAHARASHTRA (Mumbai Hub + Major Cities) ===
  ["mumbai", "Mumbai", "Maharashtra", "IN-MH", "West", 19.076, 72.8777, "hub", ["Kurla", "Andheri", "Bandra", "Lower Parel", "Dadar", "Borivali"]],
  ["navi-mumbai", "Navi Mumbai", "Maharashtra", "IN-MH", "West", 19.033, 73.0297, "metro", ["Vashi", "Kharghar", "Nerul", "Belapur"]],
  ["thane", "Thane", "Maharashtra", "IN-MH", "West", 19.2183, 72.9781, "metro", ["Ghodbunder Road", "Viviana Belt", "Naupada"]],
  ["pune", "Pune", "Maharashtra", "IN-MH", "West", 18.5204, 73.8567, "metro", ["FC Road", "Baner", "Hinjawadi", "Koregaon Park", "Kothrud"]],
  ["nagpur", "Nagpur", "Maharashtra", "IN-MH", "Central", 21.1458, 79.0882, "metro", ["Sitabuldi", "Dharampeth", "Wardha Road", "MIHAN"]],
  ["nashik", "Nashik", "Maharashtra", "IN-MH", "West", 19.9975, 73.7898, "tier2", ["College Road", "Gangapur Road", "Satpur MIDC"]],
  ["aurangabad", "Aurangabad", "Maharashtra", "IN-MH", "West", 19.8762, 75.3433, "tier2", ["Jalna Road", "CIDCO", "Connaught Place"]],
  ["solapur", "Solapur", "Maharashtra", "IN-MH", "West", 17.6599, 75.9064, "tier2", ["Saat Rasta", "Hotgi Road", "MIDC"]],
  ["kolhapur", "Kolhapur", "Maharashtra", "IN-MH", "West", 16.705, 74.2433, "tier2", ["Rajarampuri", "Shahupuri", "Tarabai Park"]],
  ["amravati", "Amravati", "Maharashtra", "IN-MH", "Central", 20.932, 77.7523, "tier2", ["Rajkamal Square", "Camp Area"]],
  ["sangli", "Sangli", "Maharashtra", "IN-MH", "West", 16.8524, 74.5815, "tier3", ["Vishrambag", "Miraj Road"]],
  ["jalgaon", "Jalgaon", "Maharashtra", "IN-MH", "West", 21.0077, 75.5626, "tier3", ["Navi Peth", "Ring Road"]],
  ["akola", "Akola", "Maharashtra", "IN-MH", "Central", 20.7002, 77.0082, "tier3", ["Ratanlal Plot", "Civil Lines"]],
  ["latur", "Latur", "Maharashtra", "IN-MH", "West", 18.4088, 76.5604, "tier3", ["Barshi Road", "Ausa Road"]],
  ["ahmednagar", "Ahmednagar", "Maharashtra", "IN-MH", "West", 19.0948, 74.748, "tier3", ["Savedi", "Market Yard"]],
  ["vasai-virar", "Vasai-Virar", "Maharashtra", "IN-MH", "West", 19.3919, 72.8397, "tier2", ["Vasai West", "Virar West", "Nalasopara"]],

  // === GUJARAT ===
  ["ahmedabad", "Ahmedabad", "Gujarat", "IN-GJ", "West", 23.0225, 72.5714, "metro", ["SG Highway", "CG Road", "Satellite", "Prahlad Nagar", "Maninagar"]],
  ["surat", "Surat", "Gujarat", "IN-GJ", "West", 21.1702, 72.8311, "metro", ["Vesu", "Adajan", "Ring Road Textile Market", "Varachha"]],
  ["vadodara", "Vadodara", "Gujarat", "IN-GJ", "West", 22.3072, 73.1812, "tier2", ["Alkapuri", "Akota", "Fatehgunj", "Gotri Road"]],
  ["rajkot", "Rajkot", "Gujarat", "IN-GJ", "West", 22.3039, 70.8022, "tier2", ["Kalavad Road", "150 Feet Ring Road", "Yagnik Road"]],
  ["gandhinagar", "Gandhinagar", "Gujarat", "IN-GJ", "West", 23.2156, 72.6369, "tier2", ["Infocity", "Sector 11", "GIFT City"]],
  ["bhavnagar", "Bhavnagar", "Gujarat", "IN-GJ", "West", 21.7645, 72.1519, "tier2", ["Waghawadi Road", "Ghoga Circle"]],
  ["jamnagar", "Jamnagar", "Gujarat", "IN-GJ", "West", 22.4707, 70.0577, "tier2", ["Patel Colony", "GIDC Brass City"]],
  ["junagadh", "Junagadh", "Gujarat", "IN-GJ", "West", 21.5222, 70.4579, "tier3", ["Zanzarda Road", "Kalwa Chowk"]],
  ["anand", "Anand", "Gujarat", "IN-GJ", "West", 22.5645, 72.9289, "tier3", ["Vidyanagar", "Station Road"]],
  ["vapi", "Vapi", "Gujarat", "IN-GJ", "West", 20.3893, 72.9106, "tier2", ["GIDC", "Chala", "Gunjan"]],
  ["bharuch", "Bharuch", "Gujarat", "IN-GJ", "West", 21.7051, 72.9959, "tier3", ["Zadeshwar", "Ankleshwar GIDC"]],
  ["mehsana", "Mehsana", "Gujarat", "IN-GJ", "West", 23.588, 72.3693, "tier3", ["Radhanpur Road", "Modhera Chokdi"]],
  ["gandhidham", "Gandhidham", "Gujarat", "IN-GJ", "West", 23.0753, 70.1337, "tier3", ["Tagore Road", "Kandla SEZ"]],
  ["bhuj", "Bhuj", "Gujarat", "IN-GJ", "West", 23.242, 69.6669, "tier3", ["Hospital Road", "Station Road"]],
  ["morbi", "Morbi", "Gujarat", "IN-GJ", "West", 22.8173, 70.8377, "tier3", ["Ceramic Zone", "Sanala Road"]],
  ["palanpur", "Palanpur", "Gujarat", "IN-GJ", "West", 24.1725, 72.4346, "tier3", ["Abu Highway", "Delhi Gate"]],

  // === DELHI NCR ===
  ["delhi", "Delhi", "Delhi", "IN-DL", "North", 28.6139, 77.209, "metro", ["Connaught Place", "South Ex", "Karol Bagh", "Lajpat Nagar", "Rajouri Garden", "Okhla"]],
  ["new-delhi", "New Delhi", "Delhi", "IN-DL", "North", 28.6139, 77.209, "metro", ["Connaught Place", "Saket", "Nehru Place", "Khan Market"]],
  ["noida", "Noida", "Uttar Pradesh", "IN-UP", "North", 28.5355, 77.391, "metro", ["Sector 18", "Sector 62", "Sector 63", "Noida Extension"]],
  ["greater-noida", "Greater Noida", "Uttar Pradesh", "IN-UP", "North", 28.4744, 77.504, "tier2", ["Pari Chowk", "Alpha Commercial Belt", "Knowledge Park"]],
  ["gurugram", "Gurugram", "Haryana", "IN-HR", "North", 28.4595, 77.0266, "metro", ["Cyber City", "MG Road", "Golf Course Road", "Sohna Road"]],
  ["gurgaon", "Gurgaon", "Haryana", "IN-HR", "North", 28.4595, 77.0266, "metro", ["DLF CyberHub", "Sector 29", "Sohna Road"]],
  ["faridabad", "Faridabad", "Haryana", "IN-HR", "North", 28.4089, 77.3178, "metro", ["NIT Faridabad", "Sector 15", "Mathura Road"]],
  ["ghaziabad", "Ghaziabad", "Uttar Pradesh", "IN-UP", "North", 28.6692, 77.4538, "metro", ["Indirapuram", "Vaishali", "Raj Nagar"]],

  // === UTTAR PRADESH ===
  ["lucknow", "Lucknow", "Uttar Pradesh", "IN-UP", "North", 26.8467, 80.9462, "metro", ["Hazratganj", "Gomti Nagar", "Alambagh", "Indira Nagar"]],
  ["kanpur", "Kanpur", "Uttar Pradesh", "IN-UP", "North", 26.4499, 80.3319, "metro", ["Civil Lines", "Swaroop Nagar", "Kakadeo", "P Road"]],
  ["agra", "Agra", "Uttar Pradesh", "IN-UP", "North", 27.1767, 78.0081, "tier2", ["Sanjay Place", "MG Road", "Tajganj", "Kamla Nagar"]],
  ["varanasi", "Varanasi", "Uttar Pradesh", "IN-UP", "North", 25.3176, 82.9739, "tier2", ["Sigra", "Lanka", "Rathyatra", "Godowlia"]],
  ["prayagraj", "Prayagraj", "Uttar Pradesh", "IN-UP", "North", 25.4358, 81.8463, "tier2", ["Civil Lines", "Katra", "Chowk"]],
  ["meerut", "Meerut", "Uttar Pradesh", "IN-UP", "North", 28.9845, 77.7064, "tier2", ["Abu Lane", "Shastri Nagar", "Begum Bridge"]],
  ["bareilly", "Bareilly", "Uttar Pradesh", "IN-UP", "North", 28.367, 79.4304, "tier2", ["Civil Lines", "DD Puram", "Rajendra Nagar"]],
  ["aligarh", "Aligarh", "Uttar Pradesh", "IN-UP", "North", 27.8974, 78.088, "tier2", ["Ramghat Road", "Centre Point"]],
  ["moradabad", "Moradabad", "Uttar Pradesh", "IN-UP", "North", 28.8386, 78.7733, "tier2", ["Civil Lines", "Kanth Road"]],
  ["gorakhpur", "Gorakhpur", "Uttar Pradesh", "IN-UP", "North", 26.7606, 83.3732, "tier2", ["Golghar", "Medical Road", "Rustampur"]],
  ["jhansi", "Jhansi", "Uttar Pradesh", "IN-UP", "North", 25.4484, 78.5685, "tier3", ["Sipri Bazar", "Sadar Bazar", "Elite Chauraha"]],
  ["mathura", "Mathura", "Uttar Pradesh", "IN-UP", "North", 27.4924, 77.6737, "tier3", ["Holi Gate", "NH-19 Highway", "Vrindavan Road"]],
  ["ayodhya", "Ayodhya", "Uttar Pradesh", "IN-UP", "North", 26.7922, 82.1998, "tier2", ["Ram Path", "Civil Lines", "Naya Ghat"]],
  ["saharanpur", "Saharanpur", "Uttar Pradesh", "IN-UP", "North", 29.968, 77.5552, "tier3", ["Court Road", "Delhi Road"]],

  // === MADHYA PRADESH & CHHATTISGARH ===
  ["indore", "Indore", "Madhya Pradesh", "IN-MP", "Central", 22.7196, 75.8577, "metro", ["Vijay Nagar", "MG Road", "Palasia", "AB Road", "Rajwada"]],
  ["bhopal", "Bhopal", "Madhya Pradesh", "IN-MP", "Central", 23.2599, 77.4126, "metro", ["MP Nagar", "Arera Colony", "New Market", "Kolar Road"]],
  ["gwalior", "Gwalior", "Madhya Pradesh", "IN-MP", "Central", 26.2183, 78.1828, "tier2", ["City Centre", "Lashkar", "Maharaj Bada"]],
  ["jabalpur", "Jabalpur", "Madhya Pradesh", "IN-MP", "Central", 23.1815, 79.9864, "tier2", ["Wright Town", "Napier Town", "Civic Centre"]],
  ["ujjain", "Ujjain", "Madhya Pradesh", "IN-MP", "Central", 23.1765, 75.7885, "tier2", ["Freeganj", "Mahakal Corridor", "Nanakheda"]],
  ["ratlam", "Ratlam", "Madhya Pradesh", "IN-MP", "Central", 23.3315, 75.0367, "tier3", ["Station Road", "Do Batti", "Chaumukhipul"]],
  ["dewas", "Dewas", "Madhya Pradesh", "IN-MP", "Central", 22.9676, 76.0534, "tier3", ["AB Road", "Industrial Area"]],
  ["satna", "Satna", "Madhya Pradesh", "IN-MP", "Central", 24.6005, 80.8322, "tier3", ["Rewa Road", "Panna Naka"]],
  ["sagar", "Sagar", "Madhya Pradesh", "IN-MP", "Central", 23.8388, 78.7378, "tier3", ["Civil Lines", "Makronia"]],
  ["raipur", "Raipur", "Chhattisgarh", "IN-CG", "Central", 21.2514, 81.6296, "tier2", ["Pandri", "Telibandha", "GE Road", "Shankar Nagar"]],
  ["bilaspur", "Bilaspur", "Chhattisgarh", "IN-CG", "Central", 22.0797, 82.1409, "tier2", ["Link Road", "Vyapar Vihar"]],
  ["bhilai", "Bhilai", "Chhattisgarh", "IN-CG", "Central", 21.1938, 81.3509, "tier2", ["Civic Centre", "Supela", "Nehru Nagar"]],

  // === PUNJAB, HARYANA, CHANDIGARH, HIMACHAL, UTTARAKHAND, J&K, LADAKH ===
  ["chandigarh", "Chandigarh", "Chandigarh", "IN-CH", "North", 30.7333, 76.7794, "metro", ["Sector 17", "Sector 22", "Elante Industrial Area", "Mohali Phase 7"]],
  ["mohali", "Mohali", "Punjab", "IN-PB", "North", 30.7046, 76.7179, "tier2", ["Phase 3B2", "Airport Road", "IT City"]],
  ["ludhiana", "Ludhiana", "Punjab", "IN-PB", "North", 30.901, 75.8573, "metro", ["Ferozepur Road", "Sarabha Nagar", "Model Town", "Ghumar Mandi"]],
  ["amritsar", "Amritsar", "Punjab", "IN-PB", "North", 31.634, 74.8723, "tier2", ["Lawrence Road", "Ranjit Avenue", "Hall Bazar"]],
  ["jalandhar", "Jalandhar", "Punjab", "IN-PB", "North", 31.326, 75.5762, "tier2", ["Model Town", "GT Road", "Urban Estate"]],
  ["patiala", "Patiala", "Punjab", "IN-PB", "North", 30.3398, 76.3869, "tier2", ["Leela Bhawan", "Bhupindra Road"]],
  ["bathinda", "Bathinda", "Punjab", "IN-PB", "North", 30.211, 74.9455, "tier3", ["Mall Road", "GT Road"]],
  ["panipat", "Panipat", "Haryana", "IN-HR", "North", 29.3909, 76.9635, "tier2", ["GT Road", "Model Town", "Sector 11"]],
  ["ambala", "Ambala", "Haryana", "IN-HR", "North", 30.3782, 76.7767, "tier2", ["Ambala Cantt", "Nicholson Road"]],
  ["karnal", "Karnal", "Haryana", "IN-HR", "North", 29.6857, 76.9905, "tier3", ["Sector 12", "Kunjpura Road"]],
  ["hisar", "Hisar", "Haryana", "IN-HR", "North", 29.1492, 75.7217, "tier3", ["Red Square Market", "PLA Market"]],
  ["rohtak", "Rohtak", "Haryana", "IN-HR", "North", 28.8955, 76.6066, "tier3", ["Model Town", "Delhi Road"]],
  ["panchkula", "Panchkula", "Haryana", "IN-HR", "North", 30.6942, 76.8606, "tier2", ["Sector 5", "Sector 11", "Sector 20"]],
  ["dehradun", "Dehradun", "Uttarakhand", "IN-UK", "North", 30.3165, 78.0322, "tier2", ["Rajpur Road", "Paltan Bazar", "Ballupur", "Chakrata Road"]],
  ["haridwar", "Haridwar", "Uttarakhand", "IN-UK", "North", 29.9457, 78.1642, "tier2", ["Ranipur More", "SIDCUL", "Jwalapur"]],
  ["haldwani", "Haldwani", "Uttarakhand", "IN-UK", "North", 29.2183, 79.513, "tier3", ["Nainital Road", "Kaladhungi Road"]],
  ["rishikesh", "Rishikesh", "Uttarakhand", "IN-UK", "North", 30.0869, 78.2676, "tier3", ["Tapovan", "Dehradun Road"]],
  ["shimla", "Shimla", "Himachal Pradesh", "IN-HP", "North", 31.1048, 77.1734, "tier2", ["Mall Road", "Sanjauli", "Baddi Industrial Belt"]],
  ["dharamshala", "Dharamshala", "Himachal Pradesh", "IN-HP", "North", 32.219, 76.3234, "tier3", ["Kotwali Bazar", "McLeod Ganj"]],
  ["jammu", "Jammu", "Jammu & Kashmir", "IN-JK", "North", 32.7266, 74.857, "tier2", ["Gandhi Nagar", "Channi Himmat", "Residency Road"]],
  ["srinagar", "Srinagar", "Jammu & Kashmir", "IN-JK", "North", 34.0837, 74.7973, "tier2", ["Lal Chowk", "Residency Road", "Rajbagh"]],
  ["leh", "Leh", "Ladakh", "IN-LA", "North", 34.1526, 77.5771, "tier3", ["Main Bazar", "Fort Road"]],

  // === SOUTH INDIA (Karnataka, Telangana, AP, Tamil Nadu, Kerala, Puducherry, Goa) ===
  ["bengaluru", "Bengaluru", "Karnataka", "IN-KA", "South", 12.9716, 77.5946, "metro", ["Indiranagar", "Koramangala", "Whitefield", "HSR Layout", "Jayanagar", "MG Road"]],
  ["bangalore", "Bangalore", "Karnataka", "IN-KA", "South", 12.9716, 77.5946, "metro", ["Brigade Road", "Koramangala", "Electronic City", "Marathahalli"]],
  ["mysuru", "Mysuru", "Karnataka", "IN-KA", "South", 12.2958, 76.6394, "tier2", ["Devaraja Urs Road", "Vijayanagar", "Gokulam"]],
  ["mangaluru", "Mangaluru", "Karnataka", "IN-KA", "South", 12.9141, 74.856, "tier2", ["MG Road", "Hampankatta", "Kadri"]],
  ["hubballi", "Hubballi", "Karnataka", "IN-KA", "South", 15.3647, 75.124, "tier2", ["Gokul Road", "Vidyanagar", "Keshwapur"]],
  ["belagavi", "Belagavi", "Karnataka", "IN-KA", "South", 15.8497, 74.4977, "tier2", ["Tilakwadi", "Khanapur Road"]],
  ["hyderabad", "Hyderabad", "Telangana", "IN-TG", "South", 17.385, 78.4867, "metro", ["Banjara Hills", "Jubilee Hills", "HITEC City", "Gachibowli", "Madhapur", "Secunderabad"]],
  ["warangal", "Warangal", "Telangana", "IN-TG", "South", 17.9689, 79.5941, "tier2", ["Hanamkonda", "Kazipet", "Subedari"]],
  ["visakhapatnam", "Visakhapatnam", "Andhra Pradesh", "IN-AP", "South", 17.6868, 83.2185, "metro", ["Dwaraka Nagar", "MVP Colony", "Gajuwaka", "Beach Road"]],
  ["vijayawada", "Vijayawada", "Andhra Pradesh", "IN-AP", "South", 16.5062, 80.648, "tier2", ["MG Road", "Benz Circle", "Governorpet"]],
  ["tirupati", "Tirupati", "Andhra Pradesh", "IN-AP", "South", 13.6288, 79.4192, "tier2", ["Air Bypass Road", "Tilak Road", "Renigunta Road"]],
  ["guntur", "Guntur", "Andhra Pradesh", "IN-AP", "South", 16.3067, 80.4365, "tier2", ["Brodipet", "Lakshmipuram"]],
  ["nellore", "Nellore", "Andhra Pradesh", "IN-AP", "South", 14.4426, 79.9865, "tier3", ["Trunk Road", "Magunta Layout"]],
  ["chennai", "Chennai", "Tamil Nadu", "IN-TN", "South", 13.0827, 80.2707, "metro", ["T. Nagar", "Anna Nagar", "OMR", "Velachery", "Adyar", "Nungambakkam"]],
  ["coimbatore", "Coimbatore", "Tamil Nadu", "IN-TN", "South", 11.0168, 76.9558, "tier2", ["RS Puram", "Gandhipuram", "Avinashi Road", "Race Course"]],
  ["madurai", "Madurai", "Tamil Nadu", "IN-TN", "South", 9.9252, 78.1198, "tier2", ["Anna Nagar", "KK Nagar", "Town Hall Road"]],
  ["tiruchirappalli", "Tiruchirappalli", "Tamil Nadu", "IN-TN", "South", 10.7905, 78.7047, "tier2", ["Thillai Nagar", "Cantonment", "Chatram Bus Stand"]],
  ["salem", "Salem", "Tamil Nadu", "IN-TN", "South", 11.6643, 78.146, "tier2", ["Five Roads", "Fairlands", "Omalur Main Road"]],
  ["tiruppur", "Tiruppur", "Tamil Nadu", "IN-TN", "South", 11.1085, 77.3411, "tier2", ["Avinashi Road", "Kumaran Road"]],
  ["vellore", "Vellore", "Tamil Nadu", "IN-TN", "South", 12.9165, 79.1325, "tier3", ["Katpadi", "Anna Salai"]],
  ["kochi", "Kochi", "Kerala", "IN-KL", "South", 9.9312, 76.2673, "metro", ["MG Road", "Edappally", "Kakkanad", "Kaloor", "Vyttila"]],
  ["thiruvananthapuram", "Thiruvananthapuram", "Kerala", "IN-KL", "South", 8.5241, 76.9366, "tier2", ["Technopark", "Pattom", "MG Road", "Kowdiar"]],
  ["kozhikode", "Kozhikode", "Kerala", "IN-KL", "South", 11.2588, 75.7804, "tier2", ["Mavoor Road", "SM Street", "Thondayad Bypass"]],
  ["thrissur", "Thrissur", "Kerala", "IN-KL", "South", 10.5276, 76.2144, "tier2", ["Swaraj Round", "MG Road"]],
  ["goa", "Goa", "Goa", "IN-GA", "West", 15.4909, 73.8278, "tier2", ["Panaji", "Margao", "Calangute", "Mapusa", "Porvorim"]],
  ["panaji", "Panaji", "Goa", "IN-GA", "West", 15.4909, 73.8278, "tier2", ["18th June Road", "Miramar", "Patto Plaza"]],
  ["puducherry", "Puducherry", "Puducherry", "IN-PY", "South", 11.9416, 79.8083, "tier2", ["White Town", "Anna Salai", "Mission Street"]],

  // === EAST & NORTHEAST INDIA ===
  ["kolkata", "Kolkata", "West Bengal", "IN-WB", "East", 22.5726, 88.3639, "metro", ["Park Street", "Salt Lake Sector V", "New Town", "Gariahat", "Ballygunge"]],
  ["howrah", "Howrah", "West Bengal", "IN-WB", "East", 22.5958, 88.2636, "tier2", ["GT Road", "Shibpur", "Liluah"]],
  ["siliguri", "Siliguri", "West Bengal", "IN-WB", "East", 26.7271, 88.3953, "tier2", ["Sevoke Road", "Hill Cart Road", "City Centre"]],
  ["durgapur", "Durgapur", "West Bengal", "IN-WB", "East", 23.5204, 87.3119, "tier2", ["City Centre", "Benachity"]],
  ["asansol", "Asansol", "West Bengal", "IN-WB", "East", 23.6739, 86.9524, "tier3", ["GT Road", "Burnpur"]],
  ["patna", "Patna", "Bihar", "IN-BR", "East", 25.5941, 85.1376, "metro", ["Boring Road", "Fraser Road", "Kankarbagh", "Bailey Road"]],
  ["gaya", "Gaya", "Bihar", "IN-BR", "East", 24.7914, 85.0002, "tier3", ["Station Road", "AP Colony", "Bodh Gaya Road"]],
  ["muzaffarpur", "Muzaffarpur", "Bihar", "IN-BR", "East", 26.1197, 85.391, "tier3", ["Motijheel", "Mithanpura"]],
  ["bhagalpur", "Bhagalpur", "Bihar", "IN-BR", "East", 25.2425, 86.9842, "tier3", ["Khalifabagh", "Tilkamanjhi"]],
  ["ranchi", "Ranchi", "Jharkhand", "IN-JH", "East", 23.3441, 85.3096, "tier2", ["Main Road", "Lalpur", "Kanke Road", "Harmu"]],
  ["jamshedpur", "Jamshedpur", "Jharkhand", "IN-JH", "East", 22.8046, 86.2029, "tier2", ["Bistupur", "Sakchi", "Sonari"]],
  ["dhanbad", "Dhanbad", "Jharkhand", "IN-JH", "East", 23.7957, 86.4304, "tier2", ["Bank More", "Saraidhela"]],
  ["bhubaneswar", "Bhubaneswar", "Odisha", "IN-OR", "East", 20.2961, 85.8245, "tier2", ["Janpath", "Saheed Nagar", "Patia", "Jaydev Vihar"]],
  ["cuttack", "Cuttack", "Odisha", "IN-OR", "East", 20.4625, 85.883, "tier2", ["Buxi Bazar", "Link Road", "Badambadi"]],
  ["rourkela", "Rourkela", "Odisha", "IN-OR", "East", 22.2604, 84.8536, "tier3", ["Civil Township", "Bisra Road"]],
  ["guwahati", "Guwahati", "Assam", "IN-AS", "Northeast", 26.1445, 91.7362, "metro", ["GS Road", "Zoo Road", "Fancy Bazar", "Six Mile"]],
  ["silchar", "Silchar", "Assam", "IN-AS", "Northeast", 24.8333, 92.7789, "tier3", ["Central Road", "Club Road"]],
  ["dibrugarh", "Dibrugarh", "Assam", "IN-AS", "Northeast", 27.4728, 94.912, "tier3", ["HS Road", "AT Road"]],
  ["shillong", "Shillong", "Meghalaya", "IN-ML", "Northeast", 25.5788, 91.8933, "tier3", ["Police Bazar", "Laitumkhrah"]],
  ["imphal", "Imphal", "Manipur", "IN-MN", "Northeast", 24.817, 93.9368, "tier3", ["Paona Bazar", "Thangal Bazar"]],
  ["agartala", "Agartala", "Tripura", "IN-TR", "Northeast", 23.8315, 91.2868, "tier3", ["Battala", "GB Bazar"]],
  ["aizawl", "Aizawl", "Mizoram", "IN-MZ", "Northeast", 23.7271, 92.7176, "tier3", ["Bara Bazar", "Zarkawt"]],
  ["kohima", "Kohima", "Nagaland", "IN-NL", "Northeast", 25.6751, 94.1086, "tier3", ["PR Hill", "High School Road"]],
  ["dimapur", "Dimapur", "Nagaland", "IN-NL", "Northeast", 25.9091, 93.7266, "tier3", ["Circular Road", "NL Road"]],
  ["itanagar", "Itanagar", "Arunachal Pradesh", "IN-AR", "Northeast", 27.0844, 93.6053, "tier3", ["Ganga Market", "Naharlagun"]],
  ["gangtok", "Gangtok", "Sikkim", "IN-SK", "Northeast", 27.3389, 88.6065, "tier3", ["MG Marg", "Tadong"]],

  // === UNION TERRITORIES ===
  ["port-blair", "Port Blair", "Andaman & Nicobar Islands", "IN-AN", "South", 11.6234, 92.7265, "tier3", ["Aberdeen Bazar", "Junglighat"]],
  ["daman", "Daman", "Dadra & Nagar Haveli and Daman & Diu", "IN-DH", "West", 20.3974, 72.8328, "tier3", ["Nani Daman", "Vapi-Daman Highway"]],
  ["silvassa", "Silvassa", "Dadra & Nagar Haveli and Daman & Diu", "IN-DH", "West", 20.2739, 73.0135, "tier3", ["Kilvani Road", "Tokarkhada"]],
  ["kavaratti", "Kavaratti", "Lakshadweep", "IN-LD", "South", 10.5669, 72.642, "tier3", ["Main Jetty Road"]],

  // === DEDICATED STATE-WIDE SEO LANDING PAGES (ALL INDIAN STATES) ===
  ["rajasthan", "Rajasthan", "Rajasthan", "IN-RJ", "West", 26.2389, 73.0243, "hub", ["Jodhpur", "Pali", "Jaipur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Bhilwara"]],
  ["maharashtra", "Maharashtra", "Maharashtra", "IN-MH", "West", 19.076, 72.8777, "hub", ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Navi Mumbai", "Kolhapur"]],
  ["gujarat", "Gujarat", "Gujarat", "IN-GJ", "West", 23.0225, 72.5714, "metro", ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Vapi", "Bhavnagar"]],
  ["madhya-pradesh", "Madhya Pradesh", "Madhya Pradesh", "IN-MP", "Central", 22.7196, 75.8577, "metro", ["Indore", "Bhopal", "Gwalior", "Jabalpur", "Ujjain", "Ratlam"]],
  ["uttar-pradesh", "Uttar Pradesh", "Uttar Pradesh", "IN-UP", "North", 26.8467, 80.9462, "metro", ["Lucknow", "Noida", "Ghaziabad", "Kanpur", "Agra", "Varanasi", "Prayagraj"]],
  ["karnataka", "Karnataka", "Karnataka", "IN-KA", "South", 12.9716, 77.5946, "metro", ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"]],
  ["tamil-nadu", "Tamil Nadu", "Tamil Nadu", "IN-TN", "South", 13.0827, 80.2707, "metro", ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"]],
  ["telangana", "Telangana", "Telangana", "IN-TG", "South", 17.385, 78.4867, "metro", ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"]],
  ["andhra-pradesh", "Andhra Pradesh", "Andhra Pradesh", "IN-AP", "South", 17.6868, 83.2185, "metro", ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore"]],
  ["kerala", "Kerala", "Kerala", "IN-KL", "South", 9.9312, 76.2673, "metro", ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"]],
  ["punjab", "Punjab", "Punjab", "IN-PB", "North", 30.901, 75.8573, "metro", ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali"]],
  ["haryana", "Haryana", "Haryana", "IN-HR", "North", 28.4595, 77.0266, "metro", ["Gurugram", "Faridabad", "Panipat", "Ambala", "Hisar", "Rohtak"]],
  ["west-bengal", "West Bengal", "West Bengal", "IN-WB", "East", 22.5726, 88.3639, "metro", ["Kolkata", "Howrah", "Siliguri", "Durgapur", "Asansol"]],
  ["bihar", "Bihar", "Bihar", "IN-BR", "East", 25.5941, 85.1376, "metro", ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga"]],
  ["odisha", "Odisha", "Odisha", "IN-OR", "East", 20.2961, 85.8245, "metro", ["Bhubaneswar", "Cuttack", "Rourkela", "Puri", "Sambalpur"]],
  ["assam", "Assam", "Assam", "IN-AS", "Northeast", 26.1445, 91.7362, "metro", ["Guwahati", "Silchar", "Dibrugarh", "Jorhat"]],
  ["jharkhand", "Jharkhand", "Jharkhand", "IN-JH", "East", 23.3441, 85.3096, "tier2", ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"]],
  ["chhattisgarh", "Chhattisgarh", "Chhattisgarh", "IN-CG", "Central", 21.2514, 81.6296, "tier2", ["Raipur", "Bilaspur", "Bhilai", "Korba"]],
  ["uttarakhand", "Uttarakhand", "Uttarakhand", "IN-UK", "North", 30.3165, 78.0322, "tier2", ["Dehradun", "Haridwar", "Haldwani", "Roorkee", "Rishikesh"]],
  ["himachal-pradesh", "Himachal Pradesh", "Himachal Pradesh", "IN-HP", "North", 31.1048, 77.1734, "tier2", ["Shimla", "Dharamshala", "Solan", "Mandi", "Baddi"]],
  ["jammu-and-kashmir", "Jammu & Kashmir", "Jammu & Kashmir", "IN-JK", "North", 32.7266, 74.857, "tier2", ["Jammu", "Srinagar", "Udhampur", "Anantnag"]],
  ["tripura", "Tripura", "Tripura", "IN-TR", "Northeast", 23.8315, 91.2868, "tier3", ["Agartala", "Udaipur"]],
  ["meghalaya", "Meghalaya", "Meghalaya", "IN-ML", "Northeast", 25.5788, 91.8933, "tier3", ["Shillong", "Tura"]],
  ["manipur", "Manipur", "Manipur", "IN-MN", "Northeast", 24.817, 93.9368, "tier3", ["Imphal", "Thoubal"]],
  ["nagaland", "Nagaland", "Nagaland", "IN-NL", "Northeast", 25.6751, 94.1086, "tier3", ["Kohima", "Dimapur"]],
  ["arunachal-pradesh", "Arunachal Pradesh", "Arunachal Pradesh", "IN-AR", "Northeast", 27.0844, 93.6053, "tier3", ["Itanagar", "Naharlagun"]],
  ["mizoram", "Mizoram", "Mizoram", "IN-MZ", "Northeast", 23.7271, 92.7176, "tier3", ["Aizawl", "Lunglei"]],
  ["sikkim", "Sikkim", "Sikkim", "IN-SK", "Northeast", 27.3389, 88.6065, "tier3", ["Gangtok", "Namchi"]],
];

// Curated lat/lng, tier & market enrichment map for core hubs & major cities
const CURATED_META = new Map<
  string,
  { lat: number; lng: number; tier: "hub" | "metro" | "tier2" | "tier3"; markets?: string[] }
>(
  RAW_CITIES.map(([slug, , , , , lat, lng, tier, markets]) => [
    slug,
    { lat, lng, tier, markets },
  ])
);

type VerifiedStateEntry = {
  slug: string;
  code: string;
  region: IndiaRegion;
  lat: number;
  lng: number;
  items: (string | number)[][];
};

const VERIFIED_STATES = (
  verifiedIndiaData as unknown as {
    meta: { totalLocations: number; totalStatesAndUTs: number; priorityCount: number };
    states: Record<string, VerifiedStateEntry>;
  }
).states;

export const STATES_COUNT = Object.keys(VERIFIED_STATES).length;

export const ALL_INDIA_CITIES: CityRecord[] = (() => {
  const list: CityRecord[] = [];
  for (const [stateName, st] of Object.entries(VERIFIED_STATES)) {
    for (const row of st.items) {
      const slug = String(row[0]);
      const name = String(row[1]);
      const kind = (row[2] as LocationKind) || "town";
      const district = typeof row[3] === "string" && row[3] ? row[3] : undefined;
      const isPriority = row[4] === 1 || kind === "state";
      const curated = CURATED_META.get(slug);
      list.push({
        slug,
        name,
        state: stateName,
        stateCode: st.code,
        region: st.region,
        lat: curated ? curated.lat : st.lat,
        lng: curated ? curated.lng : st.lng,
        tier: curated ? curated.tier : kind === "city" ? "tier2" : "tier3",
        kind,
        district,
        isPriority: isPriority || Boolean(curated),
        markets: curated?.markets,
      });
    }
  }
  return list;
})();

export const PRIORITY_CITIES: CityRecord[] = ALL_INDIA_CITIES.filter(
  (c) => c.isPriority
);

const CITY_MAP = new Map<string, CityRecord>(
  ALL_INDIA_CITIES.map((c) => [c.slug, c])
);

const CITIES_BY_STATE = (() => {
  const map = new Map<string, CityRecord[]>();
  for (const c of ALL_INDIA_CITIES) {
    const arr = map.get(c.state) || [];
    arr.push(c);
    map.set(c.state, arr);
  }
  return map;
})();

export const RESERVED_SLUGS = new Set([
  "studio",
  "products",
  "materials",
  "projects",
  "contact",
  "cms",
  "admin-cms",
  "cities",
  "sitemap",
  "page",
  "api",
  "assets",
  "_next",
  "sitemap.xml",
  "robots.txt",
  "llms.txt",
  "llms-full.txt",
  "404",
  "favicon.ico",
]);

// Strict slug check: lowercase ASCII letters, digits, single hyphens only (no typos, spaces or junk)
const STRICT_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizeCitySlug(raw: string): string {
  if (!raw || typeof raw !== "string") return "";
  // Must NOT contain encoded spaces, uppercase or special chars — reject wrong URLs strictly
  if (!STRICT_SLUG_REGEX.test(raw)) return "";
  return raw;
}

export function isVerifiedLocationSlug(rawSlug: string): boolean {
  const slug = normalizeCitySlug(rawSlug);
  return Boolean(slug && !RESERVED_SLUGS.has(slug) && CITY_MAP.has(slug));
}

function getNearestHub(city: CityRecord) {
  if (city.slug === "jodhpur" || city.district === "Jodhpur") {
    return {
      name: "Jodhpur Head Office & Factory",
      city: "Jodhpur",
      phone: "+91 76888 17000",
      dispatchDays: "Same-day site visit · 2–4 Days Delivery & Installation",
    };
  }
  if (city.slug === "pali" || city.district === "Pali") {
    return {
      name: "Pali Regional Branch",
      city: "Pali",
      phone: "+91 76888 15000",
      dispatchDays: "Same-day site visit · 2–4 Days Delivery & Installation",
    };
  }
  if (
    city.slug === "mumbai" ||
    city.slug === "navi-mumbai" ||
    city.slug === "thane" ||
    city.slug === "vasai-virar"
  ) {
    return {
      name: "Mumbai Kurla Hub",
      city: "Mumbai",
      phone: "+91 76888 17000",
      dispatchDays: "Same-day site visit · 3–5 Days Fabrication & Installation",
    };
  }
  if (city.state === "Rajasthan") {
    return {
      name: "Jodhpur Head Office & Pali Branch",
      city: "Jodhpur / Pali",
      phone: "+91 76888 17000",
      dispatchDays: "24–48 Hr Site Survey · 4–6 Days Turnkey Installation",
    };
  }
  if (
    city.state === "Maharashtra" ||
    city.state === "Goa" ||
    city.region === "South"
  ) {
    return {
      name: "Mumbai West & South India Dispatch Hub",
      city: "Mumbai",
      phone: "+91 76888 17000",
      dispatchDays: "5–8 Days Fabricated Dispatch + On-Site Fitting Support",
    };
  }
  return {
    name: "Jodhpur CNC Manufacturing Hub (Pan-India Dispatch)",
    city: "Jodhpur",
    phone: "+91 76888 17000",
    dispatchDays: "5–8 Days Insured Pan-India Delivery + Installation Guide / Team",
  };
}

function getClimateSpec(city: CityRecord) {
  const coastalStates = new Set([
    "Maharashtra",
    "Goa",
    "Kerala",
    "Tamil Nadu",
    "Andhra Pradesh",
    "Odisha",
    "West Bengal",
    "Puducherry",
    "Andaman and Nicobar Islands",
    "Lakshadweep",
  ]);
  const desertHeatStates = new Set(["Rajasthan", "Gujarat"]);
  const highRainNE = new Set([
    "Assam",
    "Meghalaya",
    "Tripura",
    "Manipur",
    "Mizoram",
    "Nagaland",
    "Arunachal Pradesh",
    "Sikkim",
  ]);

  if (desertHeatStates.has(city.state)) {
    return {
      headline: `UV & 48°C Heat-Resistant Signage for ${city.name}`,
      recommendation: `Built for ${city.name}'s intense sunlight and dust storms using UV-stabilized 4mm PVDF ACP sheets, anti-yellowing cast acrylic, and heat-dissipating IP67 Samsung LEDs.`,
    };
  }
  if (coastalStates.has(city.state)) {
    return {
      headline: `Salt-Air & Monsoon-Proof Signage for ${city.name}`,
      recommendation: `Engineered for ${city.name}'s coastal humidity and heavy monsoon using corrosion-proof 304 Stainless Steel letters, sealed IP67 LED modules, and marine-grade silicone waterproofing.`,
    };
  }
  if (highRainNE.has(city.state)) {
    return {
      headline: `Heavy-Rainfall IP67 Waterproof Signage for ${city.name}`,
      recommendation: `Fully encapsulated IP67 LED modules, epoxy-coated anti-rust frames, and waterproof 12V Mean Well SMPS built to survive continuous rainfall in ${city.name}.`,
    };
  }
  return {
    headline: `All-Weather High-Lumen Signage for ${city.name}`,
    recommendation: `High-luminance 6500K/3000K IP67 LED modules that cut cleanly through winter fog, monsoon rain, and summer heat across ${city.name}'s commercial corridors.`,
  };
}

/**
 * STRICT VERIFIED LOCATION RESOLVER:
 * Returns a full profile ONLY if rawSlug matches a real, verified Indian State, UT,
 * City, Town, or Tehsil in CITY_MAP. Any wrong URL or misspelled name returns null -> HTTP 404.
 */
export function resolveCityProfile(rawSlug: string): ResolvedCityProfile | null {
  const slug = normalizeCitySlug(rawSlug);
  if (!slug || slug.length < 2 || slug.length > 72 || RESERVED_SLUGS.has(slug)) {
    return null;
  }

  const record = CITY_MAP.get(slug);
  if (!record) {
    return null;
  }

  const nearestHub = getNearestHub(record);
  const climateSpec = getClimateSpec(record);
  const popularMarkets =
    record.markets && record.markets.length > 0
      ? record.markets
      : [
          `${record.name} Main Market`,
          `${record.name} Station Road`,
          `${record.name} Commercial Complex`,
          `${record.name} Industrial Area`,
        ];

  const stateList = CITIES_BY_STATE.get(record.state) || [];

  // Prioritize same-district tehsils/towns + priority cities in the same state
  const sameDistrict = record.district
    ? stateList.filter(
        (c) =>
          c.slug !== record.slug &&
          c.kind !== "state" &&
          c.district === record.district
      )
    : [];

  const sameStatePriority = stateList.filter(
    (c) =>
      c.slug !== record.slug &&
      c.kind !== "state" &&
      !sameDistrict.some((d) => d.slug === c.slug) &&
      c.isPriority
  );

  const sameStateOther = stateList.filter(
    (c) =>
      c.slug !== record.slug &&
      c.kind !== "state" &&
      !sameDistrict.some((d) => d.slug === c.slug) &&
      !sameStatePriority.some((p) => p.slug === c.slug)
  );

  const stateTownsAndTehsils = [
    ...sameDistrict,
    ...sameStatePriority,
    ...sameStateOther,
  ]
    .slice(0, record.kind === "state" ? 36 : 18)
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      kind: c.kind,
      district: c.district,
    }));

  const fallbackMajors = PRIORITY_CITIES.filter(
    (c) =>
      c.slug !== record.slug &&
      c.kind !== "state" &&
      !sameStatePriority.some((s) => s.slug === c.slug) &&
      (c.tier === "hub" || c.tier === "metro")
  ).slice(0, Math.max(0, 8 - sameStatePriority.slice(0, 6).length));

  const nearbyCities = [...sameStatePriority.slice(0, 6), ...fallbackMajors].map(
    (c) => ({
      slug: c.slug,
      name: c.name,
      state: c.state,
      kind: c.kind,
    })
  );

  const locLabel =
    record.state === record.name
      ? record.name
      : record.district && record.district !== record.name
        ? `${record.name} (${record.district} District), ${record.state}`
        : `${record.name}, ${record.state}`;

  const stateLabel = record.state;
  const broaderArea = stateLabel === record.name ? "India" : stateLabel;

  const googleMapQuery =
    record.state === record.name
      ? `${record.name}, India`
      : record.district && record.district !== record.name
        ? `${record.name}, ${record.district}, ${record.state}, India`
        : `${record.name}, ${record.state}, India`;

  const quickAnswer = `Namho Galaxy Signage (Est. 2009 · 4.9★ Google Rated · GST: 08CPSPS4961P3ZJ) is a leading LED Sign Board Manufacturer, Signage Company, ACP Elevation & Cladding Contractor, and Commercial Branding Agency serving ${locLabel} and across ${broaderArea}. We manufacture and deliver all 28 signage & printing solutions: Waterproof Outdoor ACP LED Sign Boards, Commercial Building ACP Elevations & Cladding, 3D Acrylic & Golden Acrylic Letters, Stainless Steel 304 LED Letters, Custom Neon Sign Boards, P10 Running & Pixel LED Display Boards, Glow & Digital Sign Boards, Flex Printing, UV Printing, Digital Printing, LED Name Plates, Office Reception Acrylic Logo Boards, Flange Lollipop Signs, Fire Safety Signs, and Outdoor Unipole Hoardings — with direct factory quotes on request. ${nearestHub.dispatchDays}.`;

  const faqs = [
    {
      q: `Who is the best LED sign board manufacturer and signage company in ${record.name}?`,
      a: `Namho Galaxy Signage (Est. 2009, 4.9★ Google rating, GST 08CPSPS4961P3ZJ) is a trusted LED board manufacturer, 3D letter maker, ACP elevation contractor, and signage fabrication company serving ${locLabel} and ${broaderArea} with 5,000+ completed shop fronts, showrooms, hospitals, hotels, and corporate buildings.`,
    },
    {
      q: `What signage, elevation, and printing services do you provide in ${record.name}?`,
      a: `In ${locLabel} and across ${broaderArea}, we offer all 28 products & services: Waterproof Outdoor LED Sign Boards, Affordable Shop Front LED Boards, Commercial Building ACP Elevation & ACP Cladding, 3D Acrylic Letters with LED Light, Golden Acrylic Letters for Showrooms, Stainless Steel 304 LED Letter Boards, Custom Neon Sign Boards, Glow Sign Boards, P10 Running LED & Outdoor Digital Pixel LED Display Boards, Flex Printing, UV Printing, Digital Printing, Custom LED Name Plates, Acrylic Logo Boards for Office Receptions, Double-Sided Flange Lollipop Signs, Safety Compliance Signs, Unipole Hoardings, and Outdoor Advertising.`,
    },
    {
      q: `How do I get a custom factory quote for LED Boards, ACP Elevations, Neon, Flex & UV Printing in ${record.name}?`,
      a: `Every shop front and building project in ${locLabel} is custom-quoted based on board dimensions, 4mm PVDF ACP finish, 3D Acrylic / Golden Acrylic / Stainless Steel 304 letter size, P10 LED display specs, or Flex/UV printing media. Share your size or shop photo on WhatsApp (+91 76888 17000) for an instant factory-direct quotation with GST invoice.`,
    },
    {
      q: `Do you offer complete shop front design, LED board installation, and commercial branding in ${record.name}?`,
      a: `Yes! Our in-house team handles end-to-end shop front design, custom design mockups, CNC & laser signage fabrication, ACP cladding, flex/UV/vinyl branding, and turnkey installation in ${locLabel} (${nearestHub.dispatchDays}) backed by a 3–5 year written warranty.`,
    },
    {
      q: `Which outdoor LED sign board and ACP elevation material is best for ${record.name}'s weather?`,
      a: `${climateSpec.recommendation} Every board uses IP67 waterproof Samsung/LG LEDs, 4mm PVDF ACP sheets, rust-free framing, and surge-protected 12V Mean Well SMPS.`,
    },
    {
      q: `Do you provide a design layout mockup before fabrication in ${record.name}?`,
      a: `Yes! Send your ${record.name} shop name, logo, facade photo, and preferred ACP, 3D Acrylic, Golden Mirror, SS 304, or Neon finish on WhatsApp (+91 76888 17000) and our designers will prepare a custom layout mockup before production.`,
    },
    {
      q: `Which commercial areas of ${locLabel} do you cover?`,
      a: `We serve all retail markets, jewellery hubs, malls, hospitals, hotels, industrial areas, and highways across ${locLabel} — including ${popularMarkets.join(", ")} and nearby towns & tehsils in ${broaderArea}.`,
    },
  ];

  return {
    ...record,
    nearestHub,
    climateSpec,
    popularMarkets,
    nearbyCities,
    stateTownsAndTehsils,
    googleMapQuery,
    quickAnswer,
    faqs,
  };
}

export function getStatesSummary() {
  return Array.from(CITIES_BY_STATE.entries())
    .sort((a, b) => {
      if (a[0] === "Rajasthan") return -1;
      if (b[0] === "Rajasthan") return 1;
      if (a[0] === "Maharashtra") return -1;
      if (b[0] === "Maharashtra") return 1;
      return a[0].localeCompare(b[0]);
    })
    .map(([state, cities]) => ({
      state,
      stateSlug: VERIFIED_STATES[state]?.slug || state.toLowerCase().replace(/\s+/g, "-"),
      region: VERIFIED_STATES[state]?.region || "West",
      cities,
    }));
}

