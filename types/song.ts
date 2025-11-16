export type SongSection = {
  name?: string;
  lines: string[];
};

export type Song = {
  id: string;
  title: string;
  artist: string;
  key: string;
  sections: SongSection[];
};
