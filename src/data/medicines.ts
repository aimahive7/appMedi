import type { Medicine } from '@/types/medicine';

export const mockMedicines: Medicine[] = [
  {
    id: 'med-001', name: 'Amoxicillin 500mg', genericName: 'Amoxicillin', brand: 'Moxikind', manufacturer: 'Mankind Pharma',
    category: 'Capsules', sku: 'AMX500-MK', hsn: '30041090', strength: '500mg', packSize: '10 Caps', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Amoxicillin Trihydrate 500mg',
  },
  {
    id: 'med-002', name: 'Paracetamol 650mg', genericName: 'Paracetamol', brand: 'Dolo 650', manufacturer: 'Micro Labs',
    category: 'Tablets', sku: 'PCM650-ML', hsn: '30049099', strength: '650mg', packSize: '15 Tabs', packType: 'Strip',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Paracetamol 650mg',
  },
  {
    id: 'med-003', name: 'Azithromycin 500mg', genericName: 'Azithromycin', brand: 'Azee 500', manufacturer: 'Cipla Ltd',
    category: 'Tablets', sku: 'AZT500-CP', hsn: '30041090', strength: '500mg', packSize: '3 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Azithromycin Dihydrate 500mg',
  },
  {
    id: 'med-004', name: 'Cetirizine 10mg', genericName: 'Cetirizine', brand: 'Cetzine', manufacturer: 'Alkem Labs',
    category: 'Tablets', sku: 'CTZ10-AL', hsn: '30049099', strength: '10mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Cetirizine Hydrochloride 10mg',
  },
  {
    id: 'med-005', name: 'Omeprazole 20mg', genericName: 'Omeprazole', brand: 'Omez', manufacturer: 'Dr. Reddy\'s',
    category: 'Capsules', sku: 'OMZ20-DR', hsn: '30049099', strength: '20mg', packSize: '10 Caps', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Omeprazole 20mg',
  },
  {
    id: 'med-006', name: 'Metformin 500mg', genericName: 'Metformin', brand: 'Glycomet', manufacturer: 'USV Pvt Ltd',
    category: 'Tablets', sku: 'MTF500-USV', hsn: '30049099', strength: '500mg', packSize: '20 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Metformin Hydrochloride 500mg',
  },
  {
    id: 'med-007', name: 'Amlodipine 5mg', genericName: 'Amlodipine', brand: 'Amlong', manufacturer: 'Micro Labs',
    category: 'Tablets', sku: 'AML5-ML', hsn: '30049099', strength: '5mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Amlodipine Besylate 5mg',
  },
  {
    id: 'med-008', name: 'Pantoprazole 40mg', genericName: 'Pantoprazole', brand: 'Pan 40', manufacturer: 'Alkem Labs',
    category: 'Tablets', sku: 'PNT40-AL', hsn: '30049099', strength: '40mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Pantoprazole Sodium 40mg',
  },
  {
    id: 'med-009', name: 'Cough Syrup', genericName: 'Dextromethorphan', brand: 'Benadryl', manufacturer: 'Johnson & Johnson',
    category: 'Syrups', sku: 'CGH-JJ', hsn: '30049011', strength: '15mg/5ml', packSize: '100ml', packType: 'Bottle',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Dextromethorphan 15mg + Phenylephrine 5mg',
  },
  {
    id: 'med-010', name: 'Ibuprofen 400mg', genericName: 'Ibuprofen', brand: 'Brufen', manufacturer: 'Abbott India',
    category: 'Tablets', sku: 'IBF400-AB', hsn: '30049099', strength: '400mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Ibuprofen 400mg',
  },
  {
    id: 'med-011', name: 'Atorvastatin 10mg', genericName: 'Atorvastatin', brand: 'Atorva', manufacturer: 'Zydus Cadila',
    category: 'Tablets', sku: 'ATV10-ZC', hsn: '30049099', strength: '10mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Atorvastatin Calcium 10mg',
  },
  {
    id: 'med-012', name: 'Montelukast 10mg', genericName: 'Montelukast', brand: 'Montair', manufacturer: 'Cipla Ltd',
    category: 'Tablets', sku: 'MNT10-CP', hsn: '30049099', strength: '10mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Montelukast Sodium 10mg',
  },
  {
    id: 'med-013', name: 'Vitamin D3 60K', genericName: 'Cholecalciferol', brand: 'D-Rise', manufacturer: 'USV Pvt Ltd',
    category: 'Capsules', sku: 'VTD60-USV', hsn: '30049099', strength: '60000 IU', packSize: '4 Caps', packType: 'Strip',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Cholecalciferol 60000 IU',
  },
  {
    id: 'med-014', name: 'Ciprofloxacin 500mg', genericName: 'Ciprofloxacin', brand: 'Ciplox 500', manufacturer: 'Cipla Ltd',
    category: 'Tablets', sku: 'CPF500-CP', hsn: '30041090', strength: '500mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Ciprofloxacin Hydrochloride 500mg',
  },
  {
    id: 'med-015', name: 'Calcium + Vitamin D3', genericName: 'Calcium Carbonate + Cholecalciferol', brand: 'Shelcal 500', manufacturer: 'Torrent Pharma',
    category: 'Tablets', sku: 'CAL500-TP', hsn: '30049099', strength: '500mg + 250 IU', packSize: '15 Tabs', packType: 'Strip',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Calcium Carbonate 1250mg + Vitamin D3 250 IU',
  },
  {
    id: 'med-016', name: 'Losartan 50mg', genericName: 'Losartan', brand: 'Losar', manufacturer: 'Hetero Healthcare',
    category: 'Tablets', sku: 'LST50-HH', hsn: '30049099', strength: '50mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Losartan Potassium 50mg',
  },
  {
    id: 'med-017', name: 'Multivitamin Tablets', genericName: 'Multivitamin', brand: 'Supradyn', manufacturer: 'Abbott India',
    category: 'Supplements', sku: 'MVT-AB', hsn: '30049099', strength: '-', packSize: '15 Tabs', packType: 'Strip',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Multivitamins + Minerals',
  },
  {
    id: 'med-018', name: 'Ranitidine 150mg', genericName: 'Ranitidine', brand: 'Rantac', manufacturer: 'J.B. Chemicals',
    category: 'Tablets', sku: 'RNT150-JB', hsn: '30049099', strength: '150mg', packSize: '10 Tabs', packType: 'Strip',
    schedule: 'H', prescriptionRequired: true, composition: 'Ranitidine Hydrochloride 150mg',
  },
  {
    id: 'med-019', name: 'Betadine Ointment', genericName: 'Povidone Iodine', brand: 'Betadine', manufacturer: 'Win-Medicare',
    category: 'Ointments', sku: 'BTD-WM', hsn: '30049099', strength: '5% w/w', packSize: '15g', packType: 'Tube',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Povidone Iodine 5% w/w',
  },
  {
    id: 'med-020', name: 'Insulin Glargine', genericName: 'Insulin Glargine', brand: 'Lantus', manufacturer: 'Sanofi India',
    category: 'Injections', sku: 'INS-SN', hsn: '30041090', strength: '100 IU/ml', packSize: '3ml Cartridge', packType: 'Pen',
    schedule: 'H', prescriptionRequired: true, composition: 'Insulin Glargine 100 IU/ml',
  },
  {
    id: 'med-021', name: 'Salbutamol Inhaler', genericName: 'Salbutamol', brand: 'Asthalin', manufacturer: 'Cipla Ltd',
    category: 'Inhalers', sku: 'SBT-CP', hsn: '30049099', strength: '100mcg', packSize: '200 doses', packType: 'Inhaler',
    schedule: 'H', prescriptionRequired: true, composition: 'Salbutamol Sulphate 100mcg',
  },
  {
    id: 'med-022', name: 'ORS Sachets', genericName: 'Oral Rehydration Salts', brand: 'Electral', manufacturer: 'FDC Ltd',
    category: 'OTC', sku: 'ORS-FDC', hsn: '30049099', strength: '-', packSize: '21.8g', packType: 'Sachet',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Sodium Chloride + Potassium Chloride + Sodium Citrate + Dextrose',
  },
  {
    id: 'med-023', name: 'Diclofenac Gel', genericName: 'Diclofenac', brand: 'Voveran', manufacturer: 'Novartis India',
    category: 'Ointments', sku: 'DCF-NV', hsn: '30049099', strength: '1% w/w', packSize: '30g', packType: 'Tube',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Diclofenac Diethylamine 1.16% w/w',
  },
  {
    id: 'med-024', name: 'Levothyroxine 50mcg', genericName: 'Levothyroxine', brand: 'Thyronorm', manufacturer: 'Abbott India',
    category: 'Tablets', sku: 'LVT50-AB', hsn: '30049099', strength: '50mcg', packSize: '100 Tabs', packType: 'Bottle',
    schedule: 'H', prescriptionRequired: true, composition: 'Levothyroxine Sodium 50mcg',
  },
  {
    id: 'med-025', name: 'B-Complex Syrup', genericName: 'Vitamin B Complex', brand: 'Becosules', manufacturer: 'Pfizer India',
    category: 'Syrups', sku: 'BCX-PF', hsn: '30049099', strength: '-', packSize: '200ml', packType: 'Bottle',
    schedule: 'OTC', prescriptionRequired: false, composition: 'Thiamine + Riboflavin + Niacinamide + Pyridoxine + Cyanocobalamin',
  },
];

export const mockManufacturers = [
  { id: 'mfg-001', name: 'Cipla Ltd', shortName: 'Cipla', contact: 'Mr. Rajesh Gupta', email: 'orders@cipla.com', phone: '+91 22 2482 6000', address: 'Mumbai Central, Mumbai, Maharashtra', gstNumber: '27AAACH1274J1ZS', drugLicense: 'MH/20B/2024/12345', isActive: true, type: 'manufacturer' as const },
  { id: 'mfg-002', name: 'Mankind Pharma', shortName: 'Mankind', contact: 'Mr. Sunil Sharma', email: 'orders@mankind.in', phone: '+91 11 4614 4444', address: 'Okhla Industrial Area, New Delhi', gstNumber: '07AABCM1234N1ZA', drugLicense: 'DL/20B/2024/67890', isActive: true, type: 'manufacturer' as const },
  { id: 'mfg-003', name: 'Micro Labs', shortName: 'Micro', contact: 'Dr. Priya Nair', email: 'supply@microlabs.in', phone: '+91 80 2222 1234', address: 'Hosur Road, Bengaluru, Karnataka', gstNumber: '29AABCM5678L1ZB', drugLicense: 'KA/20B/2024/11111', isActive: true, type: 'manufacturer' as const },
  { id: 'mfg-004', name: 'Alkem Labs', shortName: 'Alkem', contact: 'Mr. Vinod Patel', email: 'orders@alkemlabs.com', phone: '+91 22 3982 9999', address: 'Lower Parel, Mumbai, Maharashtra', gstNumber: '27AABCA9876K1ZC', drugLicense: 'MH/20B/2024/22222', isActive: true, type: 'manufacturer' as const },
  { id: 'mfg-005', name: 'Abbott India', shortName: 'Abbott', contact: 'Ms. Anita Desai', email: 'orders@abbott.in', phone: '+91 22 6979 8000', address: 'Worli, Mumbai, Maharashtra', gstNumber: '27AABCA4321M1ZD', drugLicense: 'MH/20B/2024/33333', isActive: true, type: 'manufacturer' as const },
  { id: 'sd-001', name: 'MedSupply India Distributors', shortName: 'MedSupply', contact: 'Mr. Ravi Kumar', email: 'orders@medsupply.in', phone: '+91 80 4567 8901', address: 'Whitefield, Bengaluru, Karnataka', gstNumber: '29AABCS1234P1ZE', drugLicense: 'KA/21B/2024/44444', isActive: true, type: 'super_distributor' as const },
  { id: 'sd-002', name: 'PharmaLink National Distributors', shortName: 'PharmaLink', contact: 'Mr. Deepak Jain', email: 'sales@pharmalink.in', phone: '+91 11 2345 6789', address: 'Karol Bagh, New Delhi', gstNumber: '07AABCP5678Q1ZF', drugLicense: 'DL/21B/2024/55555', isActive: true, type: 'super_distributor' as const },
];
