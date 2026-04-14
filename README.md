# OmniFlow - Smart Stadium Intelligence Dashboard

Welcome to the **OmniFlow Command Center Prototype**, a real-world deployable concept to solve core inefficiencies at massive physical events. It is a smart stadium experience system designed to improve crowd movement, reduce waiting times, and help attendees get real-time guidance during large sporting events.

---

## My Chosen Vertical
**Sports & Entertainment Events (Large-Scale Venue Intelligence)** <br>
The solution specifically targets stadiums or festival grounds holding 30,000 to 100,000+ people, solving the critical modern challenges of crowd congestion, vendor wait times, emergency response awareness, and the attendee navigation experience.

---

## Approach and Logic
The fundamental approach of OmniFlow is shifting away from *passive observation* to **active crowd orchestration**. 
Instead of merely tracking where crowds are, the logic relies on:
1. **Spatio-Temporal Graph Predictions:** Knowing a bottleneck is about to happen 15 minutes before it occurs.
2. **The Spatial Micro-Economy:** Incentivizing movement. Rather than telling attendees to avoid an area, the system uses dynamic pricing (e.g., offering automatic 15% discounts when lines are empty) to financially motivate attendees to self-balance the stadium's spatial load.
3. **Smart Queuing:** Utilizing mathematical load-balancing to provide virtual queues for facilities, eliminating physical gridlocks.

---

## How the Solution Works (The Prototype)
Since replicating physical IoT sensors (cameras, BLE beacons) is impossible in a code repository, this dashboard utilizes a robust **Simulation Engine**.
- **The Mock Backend (`simulationEngine.ts`):** Operates a synchronous loop mimicking high-throughput Kafka streams. It calculates complex changes in vendor transaction velocity and sector densities, producing events every 1000 milliseconds.
- **The UI (React + Vite):** The frontend sub-components strictly subscribe to these data feeds. When the engine detects a capacity threshold breach (e.g.,> 85% capacity), it shifts states to `Critical`, automatically generating emergency notifications and visually alerting operators via the interactive radar heatmaps.
- **Aesthetic Direction:** Developed using raw Vanilla CSS with premium glassmorphism (`backdrop-filter`), mimicking the high-stakes, data-rich aesthetic of an aerospace or defense command center.

---

## Any Assumptions Made
To design this system for the real world, several technical assumptions were made:
1. **Physical Infrastructure:** The venue possesses (or is willing to install) stereoscopic edge-AI cameras at choke points and BLE beacon arrays every 20 meters.
2. **Adoption & Privacy:** We assume at least 40-50% of attendees download the stadium's official app and consent (opt-in) to tokenized, anonymized location tracking in exchange for VIP perks and virtual queuing rights.
3. **Network Throughput:** The stadium is equipped with a private 5G mmWave or robust Wi-Fi 6 network capable of sustaining 100,000+ concurrent low-latency WebSocket connections without severe packet loss.
4. **Computational Power:** Computer Vision processing (YOLO/SORT) occurs STRICTLY on the Edge (e.g., Nvidia Jetson). Video feeds are never streamed back to the central server; only lightweight JSON telemetry (bounding box counts) is transmitted to ensure bandwidth isn't destroyed.

---
