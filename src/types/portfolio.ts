export type SpreadId =
  | "cover"
  | "editorial-1"
  | "editorial-2"
  | "graphics"
  | "photography"
  | "final";

export interface SpreadMeta {
  id: SpreadId;
  label: string;
  pageLabel: string;
  leftBg: string;
  rightBg: string;
}

export interface CategoryTab {
  id: string;
  label: string;
  targetIndex: number;
  activeIndices: number[];
  tabBg: string;
  tabActiveBg: string;
  tabText: string;
}

export const SPREADS: SpreadMeta[] = [
  {
    id: "cover",
    label: "Cover",
    pageLabel: "Closed Cover",
    leftBg: "#262320",
    rightBg: "#262320",
  },
  {
    id: "editorial-1",
    label: "Editorial · I",
    pageLabel: "Pages 01–02",
    leftBg: "#FAF8F2",
    rightBg: "#F4F1EA",
  },
  {
    id: "editorial-2",
    label: "Editorial · II",
    pageLabel: "Pages 03–04",
    leftBg: "#F4F1EA",
    rightBg: "#FAF8F2",
  },
  {
    id: "graphics",
    label: "Graphics",
    pageLabel: "Pages 05–06",
    leftBg: "#F4F1EA",
    rightBg: "#CBB08C",
  },
  {
    id: "photography",
    label: "Photography",
    pageLabel: "Pages 07–08",
    leftBg: "#F2F1EE",
    rightBg: "#EAE8E3",
  },
  {
    id: "final",
    label: "Illustration & Type",
    pageLabel: "Pages 09–10",
    leftBg: "#FAF6EE",
    rightBg: "#FBFAF5",
  },
];

export const CATEGORY_TABS: CategoryTab[] = [
  {
    id: "editorial",
    label: "Editorial",
    targetIndex: 1,
    activeIndices: [1, 2],
    tabBg: "#EFE9DC",
    tabActiveBg: "#FFFFFF",
    tabText: "#1D1E22",
  },
  {
    id: "graphics",
    label: "Graphics",
    targetIndex: 3,
    activeIndices: [3],
    tabBg: "#D6B68B",
    tabActiveBg: "#EBD1AD",
    tabText: "#2E2218",
  },
  {
    id: "photography",
    label: "Photography",
    targetIndex: 4,
    activeIndices: [4],
    tabBg: "#C9D8E8",
    tabActiveBg: "#E4EEF7",
    tabText: "#1E293B",
  },
  {
    id: "illustration",
    label: "Illustration",
    targetIndex: 5,
    activeIndices: [5],
    tabBg: "#EFC9C9",
    tabActiveBg: "#FCE1E1",
    tabText: "#3B1920",
  },
  {
    id: "typography",
    label: "Typography",
    targetIndex: 5,
    activeIndices: [5],
    tabBg: "#F2E5A8",
    tabActiveBg: "#FDF3C4",
    tabText: "#27272A",
  },
];

export interface PortfolioConfig {
  studioName: string;
  backgroundColor: string;
  editorialImage: string;
  editorialTitle: string;
  editorialNote: string;
  editorialSecondImage: string;
  editorialSecondTitle: string;
  editorialSecondNote: string;
  graphicsImage: string;
  graphicsTitle: string;
  graphicsNote: string;
  photographyImage: string;
  photographyTitle: string;
  photographyNote: string;
  illustrationImage: string;
  illustrationTitle: string;
  illustrationNote: string;
  typographyImage: string;
  typographyTitle: string;
  typographyNote: string;
}

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  studioName: "Studio Folio",
  backgroundColor: "#3A4158",
  editorialImage:
    "/src/assets/images/editorial_architectural_1798422891409.jpg",
  editorialTitle: "Architectural Dialogues",
  editorialNote:
    "Print monographs, magazine systems, and rhythmic grid architecture.",
  editorialSecondImage:
    "/src/assets/images/editorial_monograph_spread_1798429706313.jpg",
  editorialSecondTitle: "Grid & Structure Catalog",
  editorialSecondNote:
    "Swiss-grid exhibition plates, elevation diagrams, and quiet typographic pacing.",
  graphicsImage: "/src/assets/images/graphics_city_blooms_1798422891961.jpg",
  graphicsTitle: "City Blooms",
  graphicsNote:
    "Risograph editions, mixed-media collages, and playful identity scraps.",
  photographyImage:
    "/src/assets/images/photography_blue_shutter_1798422890300.jpg",
  photographyTitle: "Blue Shutter, Late Sun",
  photographyNote:
    "35mm documentary frames, coastal light, and blue-hour street studies.",
  illustrationImage:
    "/src/assets/images/illustration_sketchbook_ink_1798429704834.jpg",
  illustrationTitle: "Terracotta Rooftops",
  illustrationNote:
    "Fountain-pen linework and gouache studies drawn on cotton rag.",
  typographyImage:
    "/src/assets/images/typography_specimen_1798422892642.jpg",
  typographyTitle: "Foundry Specimen Proof",
  typographyNote:
    "Letterpress specimens, optical serif studies, and live type playground.",
};
