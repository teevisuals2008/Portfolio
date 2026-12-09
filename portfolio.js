const numberedFiles = (prefix, count, extension) =>
  Array.from({ length: count }, (_, index) => `${prefix} (${index + 1}).${extension}`);

const portraitFiles = numberedFiles("MY PORTRAITS/My Portrait", 208, "jpg");

window.portfolioGroups = [
  {
    id: "ad-gacuti",
    title: "Ad Photos — Gacuti",
    category: "campaign",
    summary: "Advertising · 10 designs",
    files: numberedFiles("Ad photos Gacuti", 10, "jpg")
  },
  {
    id: "design-posters",
    title: "Design Posters",
    category: "campaign",
    summary: "Poster design · 7 designs",
    files: [
      ...numberedFiles("Design Posters", 7, "jpg").filter(
        (filename) => filename !== "Design Posters (2).jpg"
      ),
      "Happiest Birthday to our Presidentpaulkagame Wishing you many more years of leadership Design .jpg"
    ]
  },
  {
    id: "menus",
    title: "Menus",
    category: "branding",
    summary: "Menu design · 2 designs",
    files: ["Menus (2).jpg", "Menus (1).jpg"]
  },
  {
    id: "music-cover-art",
    title: "Music Cover Art",
    category: "social",
    summary: "Cover artwork · 2 designs",
    files: numberedFiles("Music Cover art", 2, "jpg")
  },
  {
    id: "partners-logos",
    title: "Partner Logos",
    category: "branding",
    summary: "Logo design · 8 designs",
    files: [
      "Partners Logos.jpg",
      "Partners Logos (1).jpg",
      "Partners Logos (1).png",
      ...numberedFiles("Partners Logos", 6, "jpg").slice(1)
    ]
  },
  {
    id: "partners-welcome",
    title: "Welcome Aboard Designs",
    category: "campaign",
    summary: "Maisha Opticals + partner welcomes · 4 designs",
    files: numberedFiles("Partners welcome Aboard", 4, "jpg")
  },
  {
    id: "posters",
    title: "Posters",
    category: "campaign",
    summary: "Poster design · 6 designs",
    files: [
      "Poster (1).gif",
      ...numberedFiles("Poster", 5, "jpg")
    ]
  },
  {
    id: "my-portraits",
    title: "My Portraits",
    category: "portraits",
    summary: `Portrait photography · ${portraitFiles.length} photos`,
    files: portraitFiles
  }
];
