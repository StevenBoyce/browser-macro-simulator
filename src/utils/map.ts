const strokeOpacity = "0.0";

export const regionsData = [
  {
    id: "red-jungle-top",
    color: "red",
    points: "300,110 430,110 430,200 300,200",
    strokeOpacity,
  },
  {
    id: "blue-jungle-top",
    color: "blue",
    points: "120,250 120,340 250,340 250,250",
    strokeOpacity,
  },
  {
    id: "blue-jungle-bottom",
    color: "blue",
    points: "420,330 570,470 330,470 310,390",
    strokeOpacity,
  },
  {
    id: "red-jungle-bottom",
    color: "red",
    points: "490,250 620,250 620,330 490,330",
    strokeOpacity,
  },
  {
    id: "mid-lane-neutral",
    color: "white",
    points: "320,270 380,270 380,330 320,330",
    strokeOpacity,
  },
  {
    id: "mid-lane-red-tier-1",
    color: "red",
    points: "460,220 460,280 400,280 400,220",
    tower: "red",
    strokeOpacity,
  },
  {
    id: "mid-lane-red-tier-2",
    color: "red",
    points: "470,150 530,150 530,210 470,210",
    tower: "red",
    strokeOpacity,
  },
  //   {
  //     id: "mid-lane-red-tier-3",
  //     color: "red",
  //     points: "470,150 530,150 530,210 470,210",
  //   },
  {
    id: "top-lane-neutral",
    color: "white",
    points: "0,0 60,0 60,60 0,60",
    strokeOpacity,
  },
  {
    id: "bot-lane",
    color: "white",
    points: "625,430 585,455 625,485 660,460",
    strokeOpacity,
  },
  {
    id: "red-base",
    color: "red",
    points: "610,0 610,80 700,80 700,0",
    strokeOpacity,
  },
  {
    id: "blue-base",
    color: "blue",
    points: "0,520 90,520 90,600 0,600",
    strokeOpacity,
  },
  {
    id: "red-top-tier-1",
    color: "red",
    points: "80,0 140,0 140,60 80,60",
    tower: "red",
    strokeOpacity,
  },
  {
    id: "red-top-tier-2",
    color: "red",
    points: "320,0 380,0 380,60 320,60",
    tower: "red",
    strokeOpacity,
  },
  {
    id: "red-top-tier-3",
    color: "red",
    points: "540,0 600,0 600,60 540,60",
    tower: "red",
    strokeOpacity,
  },
  {
    id: "blue-top-tier-1",
    color: "blue",
    points: "0,80 60,80 60,140 0,140",
    tower: "blue",
    strokeOpacity,
  },
  {
    id: "blue-top-tier-2",
    color: "blue",
    points: "0,270 60,270 60,330 0,330",
    tower: "blue",
    strokeOpacity,
  },
  {
    id: "blue-top-tier-3",
    color: "blue",
    points: "0,450 60,450 60,510 0,510",
    tower: "blue",
    strokeOpacity,
  },

  // ... add other regions as needed
];

export const getPolygonCentroidById = (
  id: string,
  svgRef: React.RefObject<SVGSVGElement>
): { x: number; y: number } => {
  const polygon = svgRef.current?.getElementById(
    id
  ) as SVGPolygonElement | null;
  if (!polygon) {
    return { x: 0, y: 0 };
  }

  const points = polygon.points;
  let x = 0;
  let y = 0;
  let pointCount = points.numberOfItems;

  for (let i = 0; i < pointCount; i++) {
    x += points.getItem(i).x;
    y += points.getItem(i).y;
  }

  return { x: x / pointCount - 25, y: y / pointCount - 25 };
};
