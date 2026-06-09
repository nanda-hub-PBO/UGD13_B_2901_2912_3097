export const vessels = [
  {
    id: 'V001',
    name: 'Pacific Explorer',
    status: 'En Route',
    route: 'Singapore - Tokyo',
    eta: '2h 15m',
    type: 'Container Ship',
    captain: 'Capt. John Smith',
    location: 'Pacific Ocean',
    speed: '18.5 kn',
    lat: '35.6762',
    lng: '139.6503',
    x: 54,
    y: 22,
  },
  {
    id: 'V002',
    name: 'Atlantic Star',
    status: 'In Port',
    route: 'Rotterdam - Rotterdam Port',
    eta: 'Docked',
    type: 'Bulk Carrier',
    captain: 'Capt. Maria Santos',
    location: 'Rotterdam Port',
    speed: '0 kn',
    lat: '51.9244',
    lng: '4.4777',
    x: 47,
    y: 36,
  },
  {
    id: 'V003',
    name: 'Indian Ocean',
    status: 'En Route',
    route: 'Mumbai - Dubai',
    eta: '5h 42m',
    type: 'Oil Tanker',
    captain: 'Capt. Ahmed Hassan',
    location: 'Arabian Sea',
    speed: '21.2 kn',
    lat: '25.2048',
    lng: '55.2708',
    x: 54,
    y: 31,
  },
  {
    id: 'V004',
    name: 'Arctic Voyager',
    status: 'Delayed',
    route: 'Oslo - Reykjavik',
    eta: '12h 30m',
    type: 'Container Ship',
    captain: 'Capt. Lars Olsen',
    location: 'North Atlantic',
    speed: '8.3 kn',
    lat: '64.1466',
    lng: '-21.9426',
    x: 24,
    y: 63,
  },
  {
    id: 'V005',
    name: 'Southern Cross',
    status: 'Maintenance',
    route: 'Sydney Drydock - Sydney',
    eta: '48h',
    type: 'Bulk Carrier',
    captain: 'Capt. James Wilson',
    location: 'Sydney Drydock',
    speed: '0 kn',
    lat: '-33.8688',
    lng: '151.2093',
    x: 74,
    y: 70,
  },
  {
    id: 'V006',
    name: 'Mediterranean',
    status: 'En Route',
    route: 'Athens - Valletta',
    eta: '3h 55m',
    type: 'Container Ship',
    captain: 'Capt. Sofia Romano',
    location: 'Mediterranean Sea',
    speed: '19.8 kn',
    lat: '35.8989',
    lng: '14.5146',
    x: 50,
    y: 33,
  },
]

export const tabs = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'map', label: 'Map' },
  { id: 'analytics', label: 'Analytics' },
]

export const submenuContent = {
  company: {
    leftTitle: 'Company',
    rightTitle: 'Highlights',
    leftItems: [
      { title: 'Company Profile', detail: 'Halaman profil perusahaan', target: 'company' },
      { title: 'Vision & Mission', detail: 'Arah dan tujuan utama', target: 'company' },
      { title: 'Services', detail: 'Solusi maritime logistics', target: 'company' },
    ],
    rightItems: [
      { title: 'Dashboard', detail: 'Masuk ke overview utama', target: 'dashboard' },
      { title: 'Fleet', detail: 'Pantau armada kapal', target: 'fleet' },
      { title: 'Contact', detail: 'Hubungi tim Tessera', target: 'company' },
    ],
  },
  dashboard: {
    leftTitle: 'Overview',
    rightTitle: 'Quick Stats',
    leftItems: [
      { title: 'Dashboard', detail: 'Stats kapal & monitoring', target: 'dashboard' },
      { title: 'Monitoring', detail: 'Live tracking & map', target: 'map' },
      { title: 'Fleet', detail: 'Daftar armada kapal', target: 'fleet' },
      { title: 'Analytics', detail: 'Laporan & statistik', target: 'analytics' },
    ],
    rightItems: [
      { title: 'Total Kapal', detail: '12 vessels', target: 'fleet' },
      { title: 'En Route', detail: '5 active', target: 'fleet' },
      { title: 'In Port', detail: '4 docked', target: 'fleet' },
    ],
  },
  fleet: {
    leftTitle: 'Fleet Management',
    rightTitle: 'Status',
    leftItems: [
      { title: 'Fleet List', detail: 'Detail semua kapal', target: 'fleet' },
      { title: 'Live Map', detail: 'Real-time tracking', target: 'map' },
      { title: 'Dashboard', detail: 'Monitoring overview', target: 'dashboard' },
      { title: 'Analytics', detail: 'Performance metrics', target: 'analytics' },
    ],
    rightItems: [
      { title: 'En Route', detail: '5 vessels', target: 'fleet' },
      { title: 'In Port', detail: '4 vessels', target: 'fleet' },
      { title: 'Maintenance', detail: '1 vessel', target: 'fleet' },
      { title: 'Delayed', detail: '2 vessels', target: 'fleet' },
    ],
  },
  map: {
    leftTitle: 'Live Tracking',
    rightTitle: 'Features',
    leftItems: [
      { title: 'Monitoring', detail: 'Live map & tracking', target: 'map' },
      { title: 'Fleet Overview', detail: 'All vessels status', target: 'fleet' },
      { title: 'Dashboard', detail: 'Quick stats', target: 'dashboard' },
    ],
    rightItems: [
      { title: 'Real-time GPS', detail: 'Live positions', target: 'map' },
      { title: 'Weather Data', detail: 'Conditions', target: 'dashboard' },
      { title: 'Route Overlay', detail: 'Planned routes', target: 'analytics' },
    ],
  },
  analytics: {
    leftTitle: 'Reports',
    rightTitle: 'Metrics',
    leftItems: [
      { title: 'Analytics', detail: 'Laporan lengkap', target: 'analytics' },
      { title: 'Dashboard', detail: 'Live monitoring', target: 'dashboard' },
      { title: 'Fleet', detail: 'Fleet performance', target: 'fleet' },
    ],
    rightItems: [
      { title: 'On-Time Rate', detail: '92% success', target: 'analytics' },
      { title: 'Fuel Efficiency', detail: '87% score', target: 'analytics' },
      { title: 'Safety Score', detail: '95% rating', target: 'analytics' },
    ],
  },
}

export const authAccounts = [
  {
    username: 'admintessera',
    password: 'kelompok3',
    role: 'admin',
  },
  {
    username: 'usertessera',
    password: 'kelompok3',
    role: 'user',
  },
]

export const AUTH_STORAGE_KEY = 'tessera-auth-session'
export const AUTH_EVENT = 'tessera-auth-change'

export const statusColors = {
  'En Route': 'green',
  'In Port': 'blue',
  Delayed: 'yellow',
  Maintenance: 'red',
}

export const monthlyVolume = [46, 52, 48, 61, 55, 68]
export const routeDuration = [
  { label: 'SG-JP', value: 48 },
  { label: 'EU-AS', value: 71 },
  { label: 'US-EU', value: 96 },
  { label: 'AS-ME', value: 35 },
  { label: 'AU-AS', value: 52 },
]

export const initialUsers = [
  { id: 'U001', name: 'John Doe', email: 'john@tessera.com', role: 'Admin', status: 'Active' },
  { id: 'U002', name: 'Sarah Smith', email: 'sarah@tessera.com', role: 'Operator', status: 'Active' },
  { id: 'U003', name: 'Mike Johnson', email: 'mike@tessera.com', role: 'Operator', status: 'Active' },
  { id: 'U004', name: 'Emma Wilson', email: 'emma@tessera.com', role: 'Operator', status: 'Inactive' },
  { id: 'U005', name: 'David Brown', email: 'david@tessera.com', role: 'Admin', status: 'Active' },
  { id: 'U006', name: 'Lisa Anderson', email: 'lisa@tessera.com', role: 'Operator', status: 'Active' },
]

export const activityItems = [
  { id: 1, type: 'login', title: 'Logged in to system', actor: 'John Doe', detail: 'IP: 192.168.1.100', time: '2 min ago' },
  { id: 2, type: 'shift', title: 'Started day shift', actor: 'Sarah Smith', detail: 'Shift: 06:00 - 18:00', time: '15 min ago' },
  { id: 3, type: 'action', title: 'Updated vessel V001 status', actor: 'Mike Johnson', detail: 'Changed status to En Route', time: '32 min ago' },
  { id: 4, type: 'alert', title: 'Storm warning triggered', actor: 'System', detail: 'Arctic Voyager - Category 4 storm', time: '45 min ago' },
  { id: 5, type: 'logout', title: 'Logged out from system', actor: 'Emma Wilson', detail: 'Session ended normally', time: '1 hour ago' },
]

export const workflowStatuses = ['Diproses', 'Dalam Pengiriman', 'Sampai Tujuan', 'Pending', 'Selesai']

export const vehicleTypes = ['Truk Kontainer', 'Truk Box', 'Pickup Cargo', 'Trailer']

export const vehicleStatuses = ['Diproses', 'Dalam Pengiriman', 'Pending', 'Selesai']

export const weatherSnapshot = {
  temperature: '24°C',
  condition: 'Partly Cloudy',
  wind: '15 km/h',
  windDirection: 'NE',
  humidity: '68%',
  visibility: '10 km',
  pressure: '1013 hPa',
}

export const weatherWarnings = [
  {
    id: 'w1',
    title: 'Category 4 storm approaching',
    affected: 'Arctic Voyager, Pacific Explorer',
    tone: 'critical',
    badge: 'Critical',
  },
  {
    id: 'w2',
    title: 'High winds expected',
    affected: 'Mediterranean',
    tone: 'warning',
    badge: 'Warning',
  },
]

export const initialNotifications = [
  {
    id: 'n1',
    title: 'Severe Storm Warning',
    vessel: 'Arctic Voyager',
    message: 'Category 4 storm approaching vessel route. Recommend course adjustment.',
    tone: 'critical',
    badge: 'Critical',
    time: '21 min ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'Engine Temperature High',
    vessel: 'Southern Cross',
    message: 'Main engine temperature exceeding normal operating range.',
    tone: 'warning',
    badge: 'Warning',
    time: '15 min ago',
    read: false,
  },
  {
    id: 'n3',
    title: 'Signal Strength Low',
    vessel: 'Indian Ocean',
    message: 'Satellite communication signal intermittent. Switching to backup.',
    tone: 'info',
    badge: 'Info',
    time: '1 hour ago',
    read: true,
  },
]

export const vehicleCodePattern = /^(?=.*[A-Z])(?=.*\d)[A-Z0-9-]+$/
export const vehicleCapacityPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9 ]+$/
export const digitsOnlyPattern = /^\d+$/
export const decimalNumberPattern = /^\d+([.,]\d+)?$/
export const lettersOnlyPattern = /^[A-Za-z ]+$/
export const cargoLetterFields = new Set([
  'senderName',
  'receiverName',
  'originCity',
  'destinationCity',
  'itemType',
  'itemName',
  'vehicleType',
])
