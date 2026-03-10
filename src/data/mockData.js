export const ROLES = {
  ADMIN: 'admin',
  SALES_MGR: 'sales_manager',
  SALES_REP: 'sales_rep',
  SERVICE: 'service_advisor',
  FINANCE: 'finance_manager',
  PARTS: 'parts_manager',
};

export const MOCK_USERS = [
  { id:1, name:'Alex Morgan', email:'admin@nexgile.com', password:'admin123', role:ROLES.ADMIN, avatar:'AM', dept:'Administration', phone:'+1-555-0101', joined:'2022-01-15' },
  { id:2, name:'Sarah Chen', email:'sales@nexgile.com', password:'sales123', role:ROLES.SALES_MGR, avatar:'SC', dept:'Sales', phone:'+1-555-0102', joined:'2022-03-20' },
  { id:3, name:'James Wilson', email:'rep@nexgile.com', password:'rep123', role:ROLES.SALES_REP, avatar:'JW', dept:'Sales', phone:'+1-555-0103', joined:'2023-01-10' },
  { id:4, name:'Priya Patel', email:'service@nexgile.com', password:'service123', role:ROLES.SERVICE, avatar:'PP', dept:'Service', phone:'+1-555-0104', joined:'2022-06-05' },
  { id:5, name:'David Kim', email:'finance@nexgile.com', password:'finance123', role:ROLES.FINANCE, avatar:'DK', dept:'Finance', phone:'+1-555-0105', joined:'2022-09-12' },
];

export const VEHICLES = [
  { id:'VH-001', make:'Toyota', model:'Camry', year:2024, trim:'XSE', color:'Midnight Black', vin:'4T1BF3EK0AU123456', price:32500, cost:27800, mileage:0, type:'new', status:'available', location:'Lot A-12', engine:'2.5L 4-Cyl', trans:'Automatic', mpg:'29/39', days:5, emoji:'🚗' },
  { id:'VH-002', make:'Honda', model:'Accord', year:2024, trim:'Sport', color:'Sonic Gray Pearl', vin:'1HGCV1F34NA012345', price:28900, cost:24200, mileage:0, type:'new', status:'available', location:'Lot B-03', engine:'1.5L Turbo', trans:'CVT', mpg:'30/38', days:12, emoji:'🚘' },
  { id:'VH-003', make:'Ford', model:'F-150', year:2023, trim:'Lariat', color:'Iconic Silver', vin:'1FTFW1ET5PFA00123', price:54200, cost:47600, mileage:0, type:'new', status:'reserved', location:'Lot C-07', engine:'3.5L EcoBoost V6', trans:'Automatic', mpg:'18/24', days:3, emoji:'🛻' },
  { id:'VH-004', make:'Chevrolet', model:'Equinox', year:2022, trim:'LT', color:'Scarlet Red', vin:'2GNAXKEV5N6123456', price:23400, cost:19800, mileage:28540, type:'used', status:'available', location:'Lot D-15', engine:'1.5L Turbo', trans:'Automatic', mpg:'26/31', days:21, emoji:'🚙' },
  { id:'VH-005', make:'BMW', model:'3 Series', year:2023, trim:'330i xDrive', color:'Alpine White', vin:'WBA5R7C58LFH12345', price:48700, cost:41200, mileage:11200, type:'used', status:'available', location:'Showroom', engine:'2.0L Turbo I4', trans:'Automatic', mpg:'26/36', days:8, emoji:'🏎️' },
  { id:'VH-006', make:'Tesla', model:'Model 3', year:2024, trim:'Long Range AWD', color:'Deep Blue Metallic', vin:'5YJ3E1EA5PF123456', price:46990, cost:42000, mileage:0, type:'new', status:'available', location:'Lot A-01', engine:'Dual Motor Electric', trans:'Single-speed', mpg:'358mi range', days:2, emoji:'⚡' },
  { id:'VH-007', make:'Jeep', model:'Wrangler', year:2023, trim:'Rubicon', color:'Firecracker Red', vin:'1C4HJXFG7PW123456', price:56800, cost:49100, mileage:5400, type:'used', status:'sold', location:'Lot E-09', engine:'3.6L V6', trans:'6-Speed Manual', mpg:'17/23', days:45, emoji:'🚐' },
  { id:'VH-008', make:'Hyundai', model:'Tucson', year:2024, trim:'N Line', color:'Shimmering Silver', vin:'5NMJE3AE1RH123456', price:31500, cost:26800, mileage:0, type:'new', status:'available', location:'Lot B-11', engine:'2.5L 4-Cyl', trans:'8-speed DCT', mpg:'26/33', days:7, emoji:'🚗' },
  { id:'VH-009', make:'Mercedes', model:'C-Class', year:2023, trim:'C300 4MATIC', color:'Obsidian Black', vin:'W1KWF8EB5PF123456', price:52900, cost:45800, mileage:8900, type:'used', status:'available', location:'Showroom', engine:'2.0L Turbo I4', trans:'Automatic', mpg:'23/33', days:14, emoji:'🏎️' },
  { id:'VH-010', make:'Kia', model:'EV6', year:2024, trim:'GT-Line AWD', color:'Yacht Blue', vin:'KNDC3DLC7R5123456', price:44500, cost:39000, mileage:0, type:'new', status:'available', location:'Lot A-04', engine:'Dual Motor Electric', trans:'Single-speed', mpg:'274mi range', days:1, emoji:'⚡' },
];

export const LEADS = [
  { id:'LD-001', name:'Chris Johnson', email:'chris.j@email.com', phone:'+1-555-8901', source:'Autotrader', interest:'Toyota Camry 2024', status:'new', assigned:'James Wilson', created:'2024-01-11', score:85, notes:'Ready to buy this week' },
  { id:'LD-002', name:'Anna Williams', email:'anna.w@email.com', phone:'+1-555-8902', source:'Website', interest:'Tesla Model 3', status:'contacted', assigned:'Sarah Chen', created:'2024-01-10', score:92, notes:'Eco-conscious buyer' },
  { id:'LD-003', name:'Steve Rogers', email:'steve.r@email.com', phone:'+1-555-8903', source:'Phone', interest:'Ford F-150', status:'qualified', assigned:'Sarah Chen', created:'2024-01-09', score:78, notes:'Business fleet buyer' },
  { id:'LD-004', name:'Emily Davis', email:'emily.d@email.com', phone:'+1-555-8904', source:'Facebook', interest:'BMW 3 Series', status:'new', assigned:'James Wilson', created:'2024-01-11', score:65, notes:'Comparing options' },
  { id:'LD-005', name:'Marcus Lee', email:'marcus.l@email.com', phone:'+1-555-8905', source:'Referral', interest:'Mercedes C-Class', status:'qualified', assigned:'Sarah Chen', created:'2024-01-08', score:88, notes:'Referred by existing customer' },
];

export const DEALS = [
  { id:'DL-001', customer:'Robert Anderson', vehicle:'2024 Toyota Camry XSE', vehicleId:'VH-001', status:'negotiation', salePrice:31200, tradeIn:8500, downPayment:5000, financeAmt:17700, monthly:342, term:60, rate:5.9, fiProducts:['GAP Insurance','Extended Warranty'], fiProfit:2100, gross:3400, assigned:'James Wilson', created:'2024-01-10' },
  { id:'DL-002', customer:'Jennifer Martinez', vehicle:'2023 Ford F-150 Lariat', vehicleId:'VH-003', status:'closed_won', salePrice:53800, tradeIn:0, downPayment:10000, financeAmt:43800, monthly:798, term:72, rate:6.4, fiProducts:['Extended Warranty','Tire & Wheel'], fiProfit:3200, gross:6200, assigned:'Sarah Chen', created:'2024-01-05' },
  { id:'DL-003', customer:'Michael Thompson', vehicle:'2023 BMW 3 Series 330i', vehicleId:'VH-005', status:'fi_review', salePrice:47900, tradeIn:12000, downPayment:8000, financeAmt:27900, monthly:545, term:60, rate:5.2, fiProducts:['GAP Insurance','Paint Protection'], fiProfit:1800, gross:7500, assigned:'Sarah Chen', created:'2024-01-11' },
  { id:'DL-004', customer:'Lisa Park', vehicle:'2024 Hyundai Tucson N Line', vehicleId:'VH-008', status:'credit_app', salePrice:30800, tradeIn:6000, downPayment:3000, financeAmt:21800, monthly:418, term:60, rate:7.1, fiProducts:['GAP Insurance'], fiProfit:950, gross:4000, assigned:'James Wilson', created:'2024-01-11' },
  { id:'DL-005', customer:'David Brown', vehicle:'2024 Tesla Model 3 LR', vehicleId:'VH-006', status:'delivery', salePrice:46200, tradeIn:0, downPayment:15000, financeAmt:31200, monthly:598, term:60, rate:4.9, fiProducts:['Extended Warranty'], fiProfit:1200, gross:4200, assigned:'Sarah Chen', created:'2024-01-09' },
];

export const SERVICE_ORDERS = [
  { id:'RO-2401', customer:'Robert Anderson', vehicle:'2020 Toyota Camry', vin:'4T1B11HK0LU123456', advisor:'Priya Patel', tech:'Carlos Rivera', type:'maintenance', status:'in_progress', desc:'30k mile service + brake inspection', labor:320, parts:185, total:505, promised:'Jan 11, 3:00 PM', created:'Jan 11, 9:30 AM', notes:'Customer waiting' },
  { id:'RO-2402', customer:'Thomas Harris', vehicle:'2019 Ford Explorer', vin:'1FM5K8D85KGB12345', advisor:'Priya Patel', tech:'Mike Johnson', type:'repair', status:'waiting_parts', desc:'Engine diagnostic + O2 sensor replacement', labor:180, parts:340, total:520, promised:'Jan 12, 12:00 PM', created:'Jan 11, 10:15 AM', notes:'Part ordered, ETA tomorrow' },
  { id:'RO-2403', customer:'Sandra Lee', vehicle:'2022 Honda CR-V', vin:'7FARW2H52NE123456', advisor:'Priya Patel', tech:'Dan Torres', type:'recall', status:'complete', desc:'Safety recall - airbag inflator', labor:0, parts:0, total:0, promised:'Jan 11, 11:00 AM', created:'Jan 11, 8:00 AM', notes:'Completed under warranty' },
  { id:'RO-2404', customer:'Kevin Brown', vehicle:'2021 Chevrolet Silverado', vin:'1GC4YPE7XMF123456', advisor:'Priya Patel', tech:'Carlos Rivera', type:'maintenance', status:'scheduled', desc:'Oil change + tire rotation', labor:89, parts:45, total:134, promised:'Jan 12, 9:00 AM', created:'Jan 10, 4:00 PM', notes:'' },
  { id:'RO-2405', customer:'Angela White', vehicle:'2023 Jeep Grand Cherokee', vin:'1C4RJEBT1PC123456', advisor:'Priya Patel', tech:'Dan Torres', type:'repair', status:'complete', desc:'Transmission fluid flush + inspection', labor:240, parts:120, total:360, promised:'Jan 10, 5:00 PM', created:'Jan 10, 8:00 AM', notes:'All good, ready for pickup' },
];

export const PARTS = [
  { id:'PT-001', name:'Oil Filter - Toyota', number:'TOY-90915-YZZD4', category:'Filters', qty:48, minQty:10, cost:8.50, retail:18.99, supplier:'Toyota Genuine Parts', location:'Shelf A-01' },
  { id:'PT-002', name:'Brake Pad Set - Front', number:'WGD-WB1329', category:'Brakes', qty:12, minQty:5, cost:42.00, retail:89.99, supplier:'Wagner Brakes', location:'Shelf B-04' },
  { id:'PT-003', name:'Air Filter - Universal', number:'K&N-33-2304', category:'Filters', qty:3, minQty:8, cost:28.00, retail:59.99, supplier:'K&N Engineering', location:'Shelf A-03' },
  { id:'PT-004', name:'Windshield Wipers 24"', number:'BOSCH-26CA', category:'Wipers', qty:24, minQty:6, cost:12.00, retail:24.99, supplier:'Bosch Automotive', location:'Shelf C-02' },
  { id:'PT-005', name:'Spark Plug Set (4)', number:'NGK-3764', category:'Ignition', qty:8, minQty:4, cost:18.00, retail:38.99, supplier:'NGK Spark Plugs', location:'Shelf D-01' },
  { id:'PT-006', name:'Cabin Air Filter', number:'FRAM-CF10285', category:'Filters', qty:2, minQty:5, cost:14.00, retail:29.99, supplier:'FRAM Group', location:'Shelf A-05' },
  { id:'PT-007', name:'Engine Coolant 1gal', number:'PRE-50/50-G', category:'Fluids', qty:18, minQty:6, cost:9.00, retail:19.99, supplier:'Prestone', location:'Shelf E-02' },
];

export const MONTHLY_REV = [
  { m:'Aug', rev:892000, units:42, target:850000 },
  { m:'Sep', rev:945000, units:47, target:900000 },
  { m:'Oct', rev:876000, units:39, target:900000 },
  { m:'Nov', rev:1020000, units:52, target:950000 },
  { m:'Dec', rev:1180000, units:61, target:1000000 },
  { m:'Jan', rev:1050000, units:54, target:1100000 },
];

export const CUSTOMERS = [
  { id:'C-001', name:'Robert Anderson', email:'robert.a@email.com', phone:'+1-555-1234', city:'Austin, TX', type:'buyer', source:'Web', creditScore:740, lastContact:'Jan 10', totalSpend:31200, status:'active', vehicles:['2024 Toyota Camry XSE'] },
  { id:'C-002', name:'Jennifer Martinez', email:'jen.m@email.com', phone:'+1-555-2345', city:'Dallas, TX', type:'buyer', source:'Autotrader', creditScore:680, lastContact:'Jan 9', totalSpend:53800, status:'active', vehicles:['2023 Ford F-150 Lariat'] },
  { id:'C-003', name:'Michael Thompson', email:'m.thompson@email.com', phone:'+1-555-3456', city:'Houston, TX', type:'prospect', source:'Phone', creditScore:810, lastContact:'Jan 11', totalSpend:0, status:'active', vehicles:[] },
  { id:'C-004', name:'Lisa Park', email:'lisa.park@email.com', phone:'+1-555-4567', city:'San Antonio, TX', type:'prospect', source:'Referral', creditScore:720, lastContact:'Jan 8', totalSpend:0, status:'active', vehicles:[] },
  { id:'C-005', name:'Marcus Lee', email:'marcus.l@email.com', phone:'+1-555-5678', city:'Austin, TX', type:'buyer', source:'Referral', creditScore:788, lastContact:'Jan 7', totalSpend:47900, status:'active', vehicles:['2023 BMW 3 Series'] },
];

export const FI_PRODUCTS = [
  { id:'FI-001', name:'GAP Insurance', description:'Covers difference between vehicle value and loan balance', price:695, cost:120, penetration:68, sold:142 },
  { id:'FI-002', name:'Extended Warranty (5yr/100k)', description:'Comprehensive powertrain and mechanical coverage', price:1895, cost:680, penetration:52, sold:109 },
  { id:'FI-003', name:'Tire & Wheel Protection', description:'Covers repair/replacement for tire/wheel damage', price:595, cost:180, penetration:41, sold:86 },
  { id:'FI-004', name:'Paint Protection Film', description:'Invisible film protecting paint from chips and scratches', price:999, cost:350, penetration:28, sold:59 },
  { id:'FI-005', name:'Prepaid Maintenance', description:'3-year prepaid oil changes and routine maintenance', price:799, cost:290, penetration:35, sold:74 },
];
