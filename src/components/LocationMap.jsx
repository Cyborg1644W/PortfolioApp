import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right.js';
import LocateFixed from 'lucide-react/dist/esm/icons/locate-fixed.js';
import { education } from '../data';

export default function LocationMap({theme = 'dark'}) {
  const container = useRef(null), mapRef = useRef(null), tilesRef = useRef(null);
  const [selected, setSelected] = useState(0), [tileError, setTileError] = useState(false);
  const location = education[selected];
  useEffect(() => {
    const map = L.map(container.current, {scrollWheelZoom: false, zoomControl: false}).setView(education[0].coordinates, 14);
    mapRef.current = map;
    L.control.zoom({position: 'topright'}).addTo(map);
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(map);
    tilesRef.current = tiles;
    let loaded = false;
    const timeout = window.setTimeout(() => {if (!loaded) setTileError(true);}, 12000);
    tiles.on('tileerror', () => setTileError(true));
    tiles.on('tileload', () => {loaded = true; window.clearTimeout(timeout); setTileError(false);});
    education.forEach((school, i) => {
      L.marker(school.coordinates, {title: school.school, alt: school.school, icon: L.divIcon({className: 'school-marker', html: `<span>${school.short}</span>`, iconSize: [64, 36], iconAnchor: [32, 18]})}).addTo(map).on('click', () => setSelected(i));
    });
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container.current);
    return () => {window.clearTimeout(timeout); observer.disconnect(); map.remove(); mapRef.current = null;};
  }, []);
  useEffect(() => {mapRef.current?.setView(location.coordinates, 14, {animate: false});}, [location]);
  return <div className="map-card" data-map-theme={theme}><div className="map-toolbar"><span className="eyebrow">LEARNING, LOCATED.</span><div className="flex gap-1">{education.map((school, i) => <button key={school.id} className={selected === i ? 'map-tab active' : 'map-tab'} aria-pressed={selected === i} onClick={() => setSelected(i)}>{school.short}</button>)}</div></div>
    <div className="map-wrap"><div ref={container} className="map" aria-label="Interactive map of university locations. Use arrow keys to pan, plus and minus to zoom."/><button className="map-reset" aria-label="Recenter map on selected school" onClick={() => mapRef.current?.setView(location.coordinates, 14)}><LocateFixed size={18}/></button>{tileError && <p className="map-error" role="status">Map tiles unavailable. Use the location link below.</p>}</div>
    <div className="map-caption"><div><span className="eyebrow">METRO MANILA, PHILIPPINES</span><p>{location.school}</p></div><a aria-label={`Open ${location.school} in OpenStreetMap`} href={`https://www.openstreetmap.org/?mlat=${location.coordinates[0]}&mlon=${location.coordinates[1]}#map=16/${location.coordinates.join('/')}`} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={21}/></a></div>
  </div>;
}
