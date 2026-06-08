import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';
import 'leaflet-polylinedecorator';

// --- Mock Global Crisis Data distributed across continents ---
const CRISIS_DATA = [
  { 
    id: '1', 
    title: 'East African Drought & Wildfire', 
    type: 'fire', 
    severity: 'critical', 
    coordinates: [11.595, 37.390], 
    description: 'Severe structural brushfires spreading quickly across forest borders.'
  },
  { 
    id: '2', 
    title: 'Amazon Basin Flash Flooding', 
    type: 'flood', 
    severity: 'high', 
    coordinates: [-3.465, -62.215], 
    description: 'Heavy rainfall forcing river overflow. Deploying tracking and evacuation units.'
  },
  { 
    id: '3', 
    title: 'South-East Asian Medical Shortage', 
    type: 'medical', 
    severity: 'moderate', 
    coordinates: [13.756, 100.501], 
    description: 'Regional clinics requesting urgent containment routing and medical distribution.'
  },
  { 
    id: '4', 
    title: 'Mediterranean Coastal Wildfires', 
    type: 'fire', 
    severity: 'critical', 
    coordinates: [38.246, 21.734], 
    description: 'High wind speed expanding coastal brushfires toward residential sectors.'
  },
  { 
    id: '5', 
    title: 'Mississippi River Basin Level Breach', 
    type: 'flood', 
    severity: 'high', 
    coordinates: [29.951, -90.071], 
    description: 'Levee telemetry indicators flagging flood critical points.'
  }
];

// --- Custom Dynamic Map Marker Factory ---
const createCrisisIcon = (type, severity) => {
  const color = severity === 'critical' ? '#e03131' : severity === 'high' ? '#f76707' : '#fab005';
  let iconEmoji = '⚠️';
  if (type === 'fire') iconEmoji = '🔥';
  if (type === 'flood') iconEmoji = '💧';
  if (type === 'medical') iconEmoji = '🏥';

  return L.divIcon({
    className: 'custom-crisis-pin',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid white;
        box-shadow: 0 0 10px rgba(0,0,0,0.4);
       }
      ">
        <div style="transform: rotate(45deg); color: white; font-size: 16px; font-weight: bold; display: flex;">
          ${iconEmoji}
        </div>
      </div>
      <style>
        @keyframes crisisPulse {
          0% { transform: rotate(-45deg) scale(1); box-shadow: 0 0 0 0px rgba(224, 49, 49, 0.7); }
          70% { transform: rotate(-45deg) scale(1.15); box-shadow: 0 0 0 14px rgba(224, 49, 49, 0); }
          100% { transform: rotate(-45deg) scale(1); box-shadow: 0 0 0 0px rgba(224, 49, 49, 0); }
        }
      </style>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

// --- Custom Global Routing and Panning Engine ---
function GlobalRoutingEngine({ startCoords, endCoords }) {
  const map = useMap();
  const routingControlRef = useRef(null);
  const decoratorRef = useRef(null);

  useEffect(() => {
    if (!map || !startCoords) return;

    // Reset layout lines on clear/switch
    if (routingControlRef.current) {
      map.removeControl(routingControlRef.current);
      routingControlRef.current = null;
    }
    if (decoratorRef.current) {
      map.removeLayer(decoratorRef.current);
      decoratorRef.current = null;
    }

    if (!endCoords) {
      map.flyTo([20, 0], 2.5, { duration: 1.5 });
      return;
    }

    const startPoint = L.latLng(startCoords[0], startCoords[1]);
    const endPoint = L.latLng(endCoords[0], endCoords[1]);
    const straightLineKm = startPoint.distanceTo(endPoint) / 1000;

    if (straightLineKm > 4000) {
      // Intercontinental fallback vector line (Air Path)
      const polylinePoints = [startPoint, endPoint];
      const customPolyline = L.polyline(polylinePoints, { color: '#e03131', weight: 4, dashArray: '10, 10' }).addTo(map);
      
      decoratorRef.current = L.polylineDecorator(customPolyline, {
        patterns: [
          {
            offset: '20%',
            repeat: '50px',
            symbol: L.Symbol.arrowHead({
              pixelSize: 10,
              pathOptions: { fillColor: '#ffffff', fillOpacity: 1, color: '#e03131', weight: 2 }
            })
          }
        ]
      }).addTo(map);

      routingControlRef.current = {
        remove: () => map.removeLayer(customPolyline)
      };

      map.flyToBounds(L.latLngBounds([startCoords, endCoords]), { padding: [50, 50], duration: 1.5 });
    } else {
      // Intracontinental route calculation (Ground Route)
      routingControlRef.current = L.Routing.control({
        waypoints: [startPoint, endPoint],
        routeWhileDragging: false,
        addWaypoints: false,
        show: false,
        lineOptions: { styles: [{ color: '#1c7ed6', weight: 5, opacity: 0.85 }] },
        createMarker: () => null
      }).addTo(map);
      routingControlRef.current.on('routesfound', (e) => {
        const routes = e.routes;
        if (!routes || routes.length === 0) return;
        const primaryRoute = routes[0];
        const polylinePoints = primaryRoute.coordinates.map(coord => L.latLng(coord.lat, coord.lng));
        decoratorRef.current = L.polylineDecorator(polylinePoints, {
          patterns: [
            {
              offset: '10%',
              repeat: '60px',
              symbol: L.Symbol.arrowHead({ pixelSize: 12, pathOptions: { fillColor: '#ffffff', color: '#0b7285' } })
            }
          ]
        }).addTo(map);
      });

      map.flyToBounds(L.latLngBounds([startCoords, endCoords]), { padding: [80, 80], duration: 1.5 });
    }

    return () => {
      if (routingControlRef.current && map) {
        try { map.removeControl(routingControlRef.current); } catch { routingControlRef.current.remove(); }
      }
      if (decoratorRef.current && map) map.removeLayer(decoratorRef.current);
    };
  }, [startCoords, endCoords, map]);
  return null;
}
export function MapLayouts() {
  const [currentLocation, setCurrentLocation] = useState([11.595, 37.398]); 
  const [destinationCoords, setDestinationCoords] = useState(null);  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.warn("Location tracking fallback active:", error.message)
      );
    }
  }, []);

  const calculateDistance = (targetCoords) => {
    const startPoint = L.latLng(currentLocation[0], currentLocation[1]);
    const endPoint = L.latLng(targetCoords[0], targetCoords[1]);
    return (startPoint.distanceTo(endPoint) / 1000).toFixed(0);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', position: 'relative', overflow: 'hidden' }}>
      <MapContainer 
        center={[20, 0]} 
        zoom={2.5} 
        minZoom={2}
        maxZoom={18}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true} >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GlobalRoutingEngine 
          startCoords={currentLocation} 
          endCoords={destinationCoords} 
        />
        {/* Base Command Center Radius */}
        <Circle 
          center={currentLocation} 
          radius={50000} 
          pathOptions={{ fillColor: '#228be6', color: '#1c7ed6', weight: 2, fillOpacity: 0.35 }}
        >
          <Popup><strong>Operations HQ Center Node</strong></Popup>
        </Circle>

        {CRISIS_DATA.map((crisis) => {
          const directKm = calculateDistance(crisis.coordinates);
          const severityColor = crisis.severity === 'critical' ? '#e03131' : crisis.severity === 'high' ? '#f76707' : '#fab005';
          
          return (
            <React.Fragment key={crisis.id}>
              <Marker 
                position={crisis.coordinates}
                icon={createCrisisIcon(crisis.type, crisis.severity)}
                eventHandlers={{
                  click: (e) =>  e.target.openPopup()
                }}
              >
                <Popup>
                  <div style={{ minWidth: '200px', fontFamily: 'sans-serif' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <h4 style={{ margin: 0, color: '#c92a2a', fontSize: '14px' }}>{crisis.title}</h4>
                      <span style={{ 
                        backgroundColor: severityColor, 
                        color: 'white', 
                        fontSize: '10px', 
                        padding: '2px 6px', 
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 'bold'
                      }}>
                        {crisis.severity}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#495057', lineHeight: '1.4' }}>
                      {crisis.description}
                    </p>
                    <div style={{ backgroundColor: '#f1f3f5', padding: '6px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>
                  {directKm} km from your Location
                  <a>
                    <button 
                      style={{ 
                        marginLeft: '10px', 
                        padding: '4px 8px', 
                        fontSize: '10px', 
                        backgroundColor: '#228be6', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                      onClick={() => setDestinationCoords(crisis.coordinates)}
                    >
                     show route
                    </button>
                  </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}

