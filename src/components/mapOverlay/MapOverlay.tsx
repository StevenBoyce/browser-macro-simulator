import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { regionsData } from "@/utils/map";
import { setSelectedMapLocation } from "@/store/features/game/slice";

interface MapOverlayProps {
  onAreaClick: (areaId: string) => void;
  mapRef: React.RefObject<SVGSVGElement | null>;
}

// This would be your SVG component that includes the polygons with ids
const MapOverlay: React.FC<MapOverlayProps> = ({ onAreaClick, mapRef }) => {
  const renderPolygons = () => {
    return regionsData.map((region) => (
      <polygon
        key={region.id}
        id={region.id}
        points={region.points}
        fill="transparent"
        stroke={region.color}
        strokeOpacity={region.strokeOpacity}
        strokeWidth="2"
        onClick={() => onAreaClick(region.id)}
        className={region.id === "mid-lane" ? "hover" : ""}
      />
    ));
  };

  return (
    <svg
      ref={mapRef}
      width="100%"
      height="100%"
      viewBox="0 0 700 600"
      preserveAspectRatio="xMidYMid meet"
      style={{ position: "absolute", top: 0, left: 0, zIndex: 1 }}
    >
      {renderPolygons()}
    </svg>
  );
};

const GameMap: React.FC = () => {
  const mapRef = useRef<SVGSVGElement>(null);
  const [forceRender, setForceRender] = useState(false);
  const dispatch: AppDispatch = useDispatch();
  const selectedArea = useSelector(
    (state: RootState) => state.game.selectedMapLocation
  );

  useEffect(() => {
    if (mapRef.current) {
      // Trigger a re-render once the SVG is fully loaded and the ref is attached
      setForceRender((prev) => !prev);
    }
  }, [mapRef.current]);

  const handleAreaClick = (areaId: string) => {
    const area = document.getElementById(areaId);
    if (area) {
      regionsData.map((region) => {
        if (region.id !== areaId) {
          let regionArea = document.getElementById(region.id);
          regionArea?.classList.remove("fill");
        }
      });
      dispatch(setSelectedMapLocation({ id: areaId }));

      area.classList.add("fill");
    }
  };

  return (
    <div style={{ position: "relative", width: "700px", height: "600px" }}>
      <MapOverlay onAreaClick={handleAreaClick} mapRef={mapRef} />
      <img
        className="opacity-60"
        src="/img/map1280.png"
        alt="Game Map"
        style={{ width: "700px", height: "600px" }}
      />
    </div>
  );
};

export default GameMap;
