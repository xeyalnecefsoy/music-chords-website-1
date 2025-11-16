import type { Song } from "@/types/song";

export const popularSongs: Song[] = [
  {
    id: "sevgilim",
    title: "Sevgilim",
    artist: "Röya",
    key: "Am",
    sections: [
      {
        name: "Nəqarət",
        lines: [
          "[Am]Sevgi[Em]lim, [F]gəl yan[Em]ıma",
          "[Am]Sözlər [G]bitmir [F]bax göz[Em]lərimdə",
          "[Dm]Səni [E]gözləyir [Am]ürəyim",
        ],
      },
      {
        name: "Bənd",
        lines: [
          "[Am]Gecələr [G]sənsiz [F]darıxı[Em]ram",
          "[Am]Melodiya [G]tək səni [F]anı[Em]ram",
        ],
      },
    ],
  },
  {
    id: "gel-yanimda-ol",
    title: "Gəl Yanımda Ol",
    artist: "Miri Yusif",
    key: "G",
    sections: [
      {
        name: "Nəqarət",
        lines: [
          "[G]Gəl ya[D]nımda [Em]ol, [C]tək qoyma",
          "[G]Ürəyim [D]sənlə [Em]dol, [C]unutma",
        ],
      },
    ],
  },
  {
    id: "deli-kiz",
    title: "Dəli qız",
    artist: "Aygün Kazımova",
    key: "Dm",
    sections: [
      {
        lines: [
          "[Dm]Dəli [C]qız, [Bb]gülüşün [A]yadıma",
          "[Dm]Hər gün [C]yenə [Bb]dönür [A]yada",
        ],
      },
    ],
  },
];
