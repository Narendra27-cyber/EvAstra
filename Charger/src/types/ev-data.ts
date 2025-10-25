export interface EVModel {
  port: string;
  ac: string;
  dc: string;
}

export interface EVBrand {
  [model: string]: EVModel;
}

export interface EVData {
  [vehicleType: string]: {
    [brand: string]: EVBrand;
  };
}

export interface ChargingStation {
  name: string;
  rating: number;
  loc: string;
  link: string;
}

export const evData: EVData = {
  "2W": {
    "TVS Motor": { 
      "iQube": { port: "Type-2", ac: "4h", dc: "1.5h" },
      "Orbiter": { port: "Type-2", ac: "4.5h", dc: "1.8h" }
    },
    "Ather Energy": { 
      "450X": { port: "Type-2", ac: "3h", dc: "1h" },
      "450S": { port: "Type-2", ac: "3.2h", dc: "1.1h" },
      "Rizta": { port: "Type-2", ac: "3.5h", dc: "1.2h" }
    },
    "Ola Electric": {
      "S1 Pro": { port: "Type-2", ac: "4h", dc: "1.5h" },
      "S1 X": { port: "Type-2", ac: "3.8h", dc: "1.4h" },
      "Roadster": { port: "Type-2", ac: "3.5h", dc: "1.2h" }
    },
    "Bajaj Auto": { 
      "Chetak 3001": { port: "Type-2", ac: "5h", dc: "2h" },
      "Chetak 3501": { port: "Type-2", ac: "4.8h", dc: "1.9h" }
    },
    "Simple Energy": {
      "Simple One": { port: "Type-2", ac: "4.2h", dc: "1.6h" }
    },
    "Ultraviolette": {
      "F77": { port: "Type-2", ac: "3.8h", dc: "1.3h" }
    },
    "Revolt Motors": {
      "RV400": { port: "Type-2", ac: "4.5h", dc: "1.7h" },
      "RV300": { port: "Type-2", ac: "4h", dc: "1.5h" }
    },
    "Okinawa": {
      "iPraise": { port: "Type-2", ac: "5h", dc: "2h" },
      "Ridge": { port: "Type-2", ac: "4.5h", dc: "1.8h" }
    }
  },
  "3W": {
    "Mahindra Electric": { 
      "Treo": { port: "CCS2", ac: "5h", dc: "1.5h" },
      "Treo Yaari": { port: "CCS2", ac: "5.2h", dc: "1.6h" },
      "Treo Zor": { port: "CCS2", ac: "5h", dc: "1.5h" }
    },
    "TVS Motor": { 
      "King EV Max": { port: "CCS2", ac: "4.5h", dc: "1.4h" }
    },
    "Piaggio": { 
      "Ape E-City": { port: "Type-2", ac: "6h", dc: "2h" },
      "Ape E-Xtra": { port: "Type-2", ac: "6.5h", dc: "2.2h" }
    },
    "Bajaj Auto": {
      "RE E-Tec 9.0": { port: "Type-2", ac: "5.5h", dc: "1.8h" },
      "Maxima XL Cargo": { port: "Type-2", ac: "6h", dc: "2h" }
    },
    "Montra Electric": { 
      "Super Auto ePV 2.0": { port: "Type-2", ac: "5.5h", dc: "1.8h" },
      "Super Cargo": { port: "Type-2", ac: "6h", dc: "2h" }
    },
    "OSM": {
      "Rage Plus": { port: "CCS2", ac: "5h", dc: "1.5h" },
      "Stream": { port: "CCS2", ac: "5.2h", dc: "1.6h" }
    }
  },
  "4W": {
    "Tata": { 
      "Tiago.ev": { port: "Type-2 (AC), CCS-2 (DC)", ac: "3.3 kW: ~6.9h / 7.2 kW: ~2.6h", dc: "~57min" },
      "Tigor.ev": { port: "Type-2 (AC), CCS-2 (DC)", ac: "3.3 kW: ~8.5h", dc: "~65min" },
      "Punch.ev": { port: "Type-2 (AC), CCS-2 (DC)", ac: "3.3 kW: ~9.4h / 7.2 kW: ~3.5h", dc: "~56min" },
      "Nexon.ev": { port: "Type-2 (AC), CCS-2 (DC)", ac: "7.2 kW: ~6.5h", dc: "~40min" },
      "Curvv.ev": { port: "Type-2 (AC), CCS-2 (DC)", ac: "7.2 kW: ~6.5–7.9h", dc: "~40min" },
      "Harrier.ev": { port: "Type-2 (AC), CCS-2 (DC)", ac: "7.2 kW: ~9.3h", dc: "100 kW DC: ~25min (20→80%)" }
    },
    "Mahindra": {
      "XUV400": { port: "CCS2", ac: "7-13h", dc: "50min" }
    },
    "MG Motor": {
      "ZS EV": { port: "CCS2", ac: "8-9h", dc: "60min" },
      "Comet EV": { port: "Type-2", ac: "7h", dc: "N/A" }
    },
    "Hyundai": {
      "Kona Electric": { port: "CCS2", ac: "6-10h", dc: "57min" },
      "Ioniq 5": { port: "CCS2", ac: "7h", dc: "18min" }
    },
    "Kia": {
      "EV6": { port: "CCS2", ac: "7.5h", dc: "18min" }
    },
    "BYD": {
      "Atto 3": { port: "CCS2", ac: "10h", dc: "50min" },
      "e6": { port: "CCS2", ac: "12h", dc: "90min" },
      "Seal": { port: "CCS2", ac: "8.5h", dc: "37min" }
    },
    "Volvo": {
      "XC40 Recharge": { port: "CCS2", ac: "8h", dc: "28min" },
      "C40 Recharge": { port: "CCS2", ac: "8h", dc: "28min" }
    },
    "BMW": {
      "iX": { port: "CCS2", ac: "11h", dc: "35min" },
      "i4": { port: "CCS2", ac: "8.5h", dc: "31min" },
      "i7": { port: "CCS2", ac: "11h", dc: "34min" },
      "iX1": { port: "CCS2", ac: "6.5h", dc: "29min" }
    },
    "Mercedes-Benz": {
      "EQC": { port: "CCS2", ac: "11h", dc: "40min" },
      "EQS": { port: "CCS2", ac: "10h", dc: "31min" },
      "EQB": { port: "CCS2", ac: "8h", dc: "32min" },
      "EQE": { port: "CCS2", ac: "9.5h", dc: "32min" }
    },
    "Audi": {
      "Q8 e-tron": { port: "CCS2", ac: "9-12h", dc: "31min" },
      "e-tron GT": { port: "CCS2", ac: "9.5h", dc: "22min" }
    },
    "Porsche": {
      "Taycan": { port: "CCS2", ac: "9h", dc: "23min" }
    },
    "Mini": {
      "Cooper SE": { port: "CCS2", ac: "3.5h", dc: "36min" }
    },
    "Citroen": {
      "eC3": { port: "CCS2", ac: "10.5h", dc: "57min" }
    },
    "Pravaig": {
      "Defy": { port: "CCS2", ac: "8h", dc: "30min" }
    },
    "Fisker": {
      "Ocean": { port: "CCS2", ac: "11h", dc: "30min" }
    }
  },
  "Truck": {
    "Omega Seiki": { 
      "OSM M1KA": { port: "CCS2", ac: "10h", dc: "2.5h" } 
    },
    "Tata Motors": { 
      "Ultra T.7 Electric": { port: "CCS2", ac: "12h", dc: "3h" } 
    },
    "Ashok Leyland": { 
      "Boss 1219 EV": { port: "CCS2", ac: "14h", dc: "3.5h" } 
    }
  }
};

export const chargingStations: ChargingStation[] = [
  { name: "ElectricPe Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://maps.app.goo.gl/SLncCVJpEXLbXKRt9" },
  { name: "Kazam Charging Station", rating: 4.5, loc: "Bengaluru", link: "https://maps.app.goo.gl/EiGefqUZFvBsQDk7A" },
  { name: "Bolt.Earth - Electric Vehicle Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://maps.app.goo.gl/KaGGoept7x9EVwof8" },
  { name: "Ather Grid Charging Station", rating: 4.8, loc: "Bengaluru", link: "https://maps.app.goo.gl/hpcQFkF81idZb6U96" },
  { name: "Bolt.Earth Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://maps.app.goo.gl/uKBcareW5pTU8HrX8" },
  { name: "ElectricPe Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://maps.app.goo.gl/nPeEGZ36S52HbkGv7" },
  { name: "ElectricPe Charging Station", rating: 4.5, loc: "Bengaluru", link: "https://maps.app.goo.gl/NqyAp14btKDbPdtbA" },
  { name: "Tata Power Charging Station", rating: 4.8, loc: "Bengaluru", link: "https://maps.app.goo.gl/4xnYWGghMNL29tXz5" },
  { name: "Tata Power Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://maps.app.goo.gl/hcqRPB7JwkdcoLsj6" },
  { name: "Tata Power Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://maps.app.goo.gl/D2p76g6k2itRKpTh8" },
  { name: "Electric Vehicle Charging Station", rating: 4.5, loc: "Bengaluru", link: "https://maps.app.goo.gl/3Jf8PH7eVYAmi8z77" },
  { name: "Charzer Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://maps.app.goo.gl/BpGm24fXRcrmHdhU6" },
  { name: "Ather Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://maps.app.goo.gl/RZteHuVK431XSo2z7" },
  { name: "BESCOM Charging Station", rating: 4.5, loc: "Bengaluru", link: "https://maps.app.goo.gl/og5HmgWcHndZKP3bA" },
  { name: "Thunder Plus Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://maps.app.goo.gl/zPUqpNVbeywqKQM88" },
  { name: "Statiq Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://share.google/OH3h6ABvxbnlXHiGA" },
  { name: "BESCOM Charging Station", rating: 4.5, loc: "Bengaluru", link: "https://share.google/X0an2NxXqHMwjougi" },
  { name: "BESCOM Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://share.google/3tmqFrL4qhNUJPfi2" },
  { name: "Zeon Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://maps.app.goo.gl/pyqVmsTSMrF6oPYA8" },
  { name: "ElectricPe Charging Station", rating: 4.8, loc: "Bengaluru", link: "https://maps.app.goo.gl/jfu6eP2MdBtA92Xw8" },
  { name: "Statiq Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://maps.app.goo.gl/b8ahizP9Qet2v3Hk9" },
  { name: "Tata Power Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://maps.app.goo.gl/ZrQQ1LS6bPb1kHmh8" },
  { name: "Chetak EV Service - Banashankari", rating: 4.5, loc: "Banashankari", link: "https://maps.app.goo.gl/6ZDxJzki4EuykBwm6" },
  { name: "Statiq Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://share.google/OH3h6ABvxbnlXHiGA" },
  { name: "BESCOM Charging Station", rating: 4.5, loc: "Bengaluru", link: "https://share.google/X0an2NxXqHMwjougi" },
  { name: "BESCOM Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://share.google/3tmqFrL4qhNUJPfi2" },
  { name: "Tata Power Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://share.google/msPwQVmsA8oAeAb3b" },
  { name: "Zeon Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://share.google/vvXChkmfrCs2pITJt" },
  { name: "Zeon Charging Station", rating: 4.8, loc: "Bengaluru", link: "https://share.google/7AIErA95Vk7PMwYSa" },
  { name: "Mercedes-Benz Charging Station", rating: 4.7, loc: "Bengaluru", link: "https://share.google/VgGjINrWbpfIhkg8F" },
  { name: "Electric Vehicle Charging Station", rating: 4.5, loc: "Bengaluru", link: "https://share.google/52GWOGLoAVULwqIA5" },
  { name: "Shell Recharge Charging Station", rating: 4.8, loc: "Bengaluru", link: "https://share.google/xKKsPEkgpCYKXzrCW" },
  { name: "Electric Vehicle Charging Station", rating: 4.6, loc: "Bengaluru", link: "https://share.google/a5jP3hkPQiURNJ1C5" }
];