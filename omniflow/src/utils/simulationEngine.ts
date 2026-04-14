export interface Sector {
  id: string;
  name: string;
  capacity: number;
  currentOccupancy: number;
  status: 'Normal' | 'Warning' | 'Critical';
}

export interface Vendor {
  id: string;
  name: string;
  type: string;
  waitLevel: 'Low' | 'Medium' | 'High';
  waitTimeMin: number;
  dynamicDiscount: number;
}

export interface Alert {
  id: string;
  time: string;
  message: string;
  level: 'Info' | 'Warning' | 'Critical';
}

export class SimulationEngine {
  private listeners: ((data: any) => void)[] = [];
  private state = {
    sectors: [
      { id: '101', name: 'Section 101 (North)', capacity: 500, currentOccupancy: 200, status: 'Normal' },
      { id: '102', name: 'Section 102 (North)', capacity: 500, currentOccupancy: 350, status: 'Warning' },
      { id: '103', name: 'Section 103 (East)', capacity: 500, currentOccupancy: 480, status: 'Critical' },
      { id: '104', name: 'Section 104 (South)', capacity: 500, currentOccupancy: 150, status: 'Normal' },
    ] as Sector[],
    vendors: [
      { id: 'v1', name: 'Grill Master North', type: 'Food', waitLevel: 'Medium', waitTimeMin: 12, dynamicDiscount: 0 },
      { id: 'v2', name: 'Beer Station East', type: 'Beverage', waitLevel: 'High', waitTimeMin: 22, dynamicDiscount: 0 },
      { id: 'v3', name: 'Burger Joint West', type: 'Food', waitLevel: 'Low', waitTimeMin: 3, dynamicDiscount: 15 },
    ] as Vendor[],
    alerts: [
      { id: 'a1', time: '18:42', message: 'System initiated. AI Routing active.', level: 'Info' }
    ] as Alert[]
  };

  constructor() {
    setInterval(() => this.tick(), 1000); // Faster updates!
  }

  subscribe(callback: (data: any) => void) {
    this.listeners.push(callback);
    callback(JSON.parse(JSON.stringify(this.state)));
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify() {
    this.listeners.forEach(l => l(JSON.parse(JSON.stringify(this.state))));
  }

  private tick() {
    // Simulate crowd movement rapidly
    this.state.sectors.forEach(sector => {
      const change = Math.floor(Math.random() * 101) - 50; // -50 to +50
      sector.currentOccupancy = Math.max(0, Math.min(sector.capacity, sector.currentOccupancy + change));
      
      const ratio = sector.currentOccupancy / sector.capacity;
      sector.status = ratio > 0.85 ? 'Critical' : ratio > 0.5 ? 'Warning' : 'Normal';
    });

    // Simulate vendor processing rapidly
    this.state.vendors.forEach(vendor => {
      const change = Math.floor(Math.random() * 9) - 4; // -4 to +4
      vendor.waitTimeMin = Math.max(0, vendor.waitTimeMin + change);
      
      if (vendor.waitTimeMin > 18) {
        vendor.waitLevel = 'High';
        vendor.dynamicDiscount = 0;
      } else if (vendor.waitTimeMin > 8) {
        vendor.waitLevel = 'Medium';
        vendor.dynamicDiscount = 0;
      } else {
        vendor.waitLevel = 'Low';
        vendor.dynamicDiscount = Math.floor(Math.random() * 4) * 5; // 0, 5, 10, or 15%
      }
    });

    // Random events more frequent
    if (Math.random() < 0.25) {
      const criticallyCrowded = this.state.sectors.find(s => s.status === 'Critical');
      if (criticallyCrowded) {
        const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: "numeric", 
              minute: "numeric", second: "numeric" });
        const alerts = [
          `Bottleneck detected at ${criticallyCrowded.name}. Rerouting inbound traffic.`,
          `Medical team dispatched to outer ring near ${criticallyCrowded.name}.`,
          `Dynamic pricing disabled for vendors in ${criticallyCrowded.name} due to capacity.`
        ];
        this.state.alerts.unshift({
          id: Date.now().toString() + Math.random(),
          time,
          message: alerts[Math.floor(Math.random() * alerts.length)],
          level: 'Warning'
        });
        if (this.state.alerts.length > 50) this.state.alerts.pop();
      }
    }

    this.notify();
  }
}

export const engine = new SimulationEngine();
