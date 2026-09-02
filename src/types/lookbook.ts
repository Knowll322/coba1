export type ChapterId = 'liftoff' | 'machine' | 'current' | 'transmission';

export interface LookItem {
  id: string;
  chapter: ChapterId;
  lookNumber: string;
  title: string;
  subtitle: string;
  silhouetteType: string;
  fabric: string;
  colorTone: string;
  accentColor: string;
  image: string;
  highResImage: string;
  videoUrl?: string;
  videoPoster?: string;
  duotoneClass: string;
  editorialText: string;
  details: string[];
  specs: {
    weight: string;
    temperatureIndex: string;
    structureRating: string;
    edition: string;
  };
  coordinates: string;
  year: string;
}

export interface ChapterMeta {
  id: ChapterId;
  index: string;
  title: string;
  subtitle: string;
  themeColor: string;
  textColor: string;
  accentColor: string;
  description: string;
  coordinates: string;
}

export type CursorMode = 'default' | 'view' | 'drag' | 'expand' | 'link';
