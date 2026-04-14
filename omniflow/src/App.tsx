import { useEffect, useState } from 'react';
import './App.css';
import { engine } from './utils/simulationEngine';

function App() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = engine.subscribe(setData);
    return () => unsubscribe();
  }, []);

  if (!data) return <div>Loading Systems...</div>;

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div>
          <h1 className="heading-display" style={{ color: 'var(--accent-primary)', fontSize: '24px', marginBottom: '8px' }}>
            OmniFlow
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px' }}>
            Operations Center
          </p>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
          <div style={{ color: 'var(--text-primary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--accent-secondary)', opacity: 0.8 }}></div>
            Live Command
          </div>
          <div style={{ color: 'var(--text-muted)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-tertiary)' }}></div>
            Analytics
          </div>
          <div style={{ color: 'var(--text-muted)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--bg-tertiary)' }}></div>
            Vendor Management
          </div>
        </nav>
      </aside>

      {/* Top Bar */}
      <header className="top-bar">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span className="live-indicator"></span>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '1px' }}>SYSTEM LIVE</span>
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Super Bowl LVIII</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Las Vegas, NV</div>
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--accent-primary), var(--accent-secondary))' }}></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        
        {/* Stadium Map Preview Widget */}
        <div className="widget glass-panel">
           <div className="widget-header">
             <div className="widget-title">Crowd Density (CV)</div>
           </div>
           
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', height: '100%' }}>
             {data.sectors.map((sector: any) => (
               <div key={sector.id} style={{ 
                 background: 'rgba(0,0,0,0.2)', 
                 border: `1px solid ${sector.status === 'Critical' ? 'var(--danger)' : sector.status === 'Warning' ? 'var(--warning)' : 'var(--glass-border)'}`,
                 borderRadius: '12px',
                 padding: '16px',
                 display: 'flex',
                 flexDirection: 'column',
                 justifyContent: 'center',
                 position: 'relative',
                 overflow: 'hidden'
               }}>
                 {/* Heatmap overlay glow */}
                 <div style={{
                   position: 'absolute',
                   bottom: 0, left: 0, right: 0,
                   height: `${(sector.currentOccupancy / sector.capacity) * 100}%`,
                   background: sector.status === 'Critical' ? 'rgba(255, 0, 85, 0.15)' : sector.status === 'Warning' ? 'rgba(255, 184, 0, 0.15)' : 'rgba(0, 229, 255, 0.05)',
                   transition: 'height 1s ease',
                   zIndex: 0
                 }}></div>

                 <div style={{ zIndex: 1, position: 'relative' }}>
                   <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{sector.name}</div>
                   <div className="heading-display" style={{ fontSize: '32px', color: sector.status === 'Critical' ? 'var(--danger)' : 'var(--text-primary)', marginTop: '8px' }}>
                     {sector.currentOccupancy} <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}>/ {sector.capacity}</span>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Notifications & Engine Stream */}
        <div className="widget glass-panel" style={{ gridRow: '1 / span 2', gridColumn: '2' }}>
           <div className="widget-header">
             <div className="widget-title">Notification Stream</div>
           </div>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', paddingRight: '8px' }}>
             {data.alerts.map((alert: any) => (
               <div key={alert.id} style={{
                 padding: '16px',
                 borderRadius: '12px',
                 background: 'rgba(0,0,0,0.3)',
                 borderLeft: `4px solid ${alert.level === 'Warning' ? 'var(--warning)' : alert.level === 'Critical' ? 'var(--danger)' : 'var(--accent-primary)'}`
               }}>
                 <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>{alert.time}</div>
                 <div style={{ fontSize: '14px', lineHeight: '1.4' }}>{alert.message}</div>
               </div>
             ))}
           </div>
        </div>

        {/* Vendors and Queues View */}
        <div className="widget glass-panel" style={{ gridColumn: '1' }}>
           <div className="widget-header">
             <div className="widget-title">Smart Queue Manager</div>
           </div>
           
           <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '16px' }}>
             <thead>
               <tr style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase' }}>
                 <th style={{ paddingBottom: '16px', fontWeight: 600 }}>Vendor</th>
                 <th style={{ paddingBottom: '16px', fontWeight: 600 }}>Algorithm Status</th>
                 <th style={{ paddingBottom: '16px', fontWeight: 600 }}>Wait Time</th>
                 <th style={{ paddingBottom: '16px', fontWeight: 600 }}>Dyn. Load Balancer</th>
               </tr>
             </thead>
             <tbody>
               {data.vendors.map((vendor: any) => (
                 <tr key={vendor.id} style={{ borderTop: '1px solid var(--glass-border)' }}>
                   <td style={{ padding: '16px 0' }}>
                     <div style={{ fontWeight: 500 }}>{vendor.name}</div>
                     <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{vendor.type}</div>
                   </td>
                   <td style={{ padding: '16px 0' }}>
                     <span style={{
                       padding: '4px 12px',
                       borderRadius: '20px',
                       fontSize: '12px',
                       fontWeight: 600,
                       background: vendor.waitLevel === 'Low' ? 'rgba(0, 255, 136, 0.1)' : vendor.waitLevel === 'Medium' ? 'rgba(255, 184, 0, 0.1)' : 'rgba(255, 0, 85, 0.1)',
                       color: vendor.waitLevel === 'Low' ? 'var(--success)' : vendor.waitLevel === 'Medium' ? 'var(--warning)' : 'var(--danger)'
                     }}>
                       {vendor.waitLevel}
                     </span>
                   </td>
                   <td style={{ padding: '16px 0', fontFamily: 'var(--font-display)', fontSize: '18px' }}>
                     {vendor.waitTimeMin} min
                   </td>
                   <td style={{ padding: '16px 0' }}>
                     {vendor.dynamicDiscount > 0 ? (
                       <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', fontSize: '14px', fontWeight: 500 }}>
                         <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
                         Pushing -{vendor.dynamicDiscount}% Promo
                       </div>
                     ) : (
                       <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>None</span>
                     )}
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>

      </main>
    </div>
  );
}

export default App;
